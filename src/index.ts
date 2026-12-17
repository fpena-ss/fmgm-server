import type { Core } from '@strapi/strapi';

/**
 * Los links del menú creados antes de agregar `navType` quedaron con el valor
 * en NULL. Como el campo es obligatorio, Strapi rechaza publicar el menú
 * ("validation issue") y el selector llega vacío en el admin.
 * Este backfill es idempotente: solo toca filas con navType vacío.
 */
const backfillMenuNavType = async (strapi: Core.Strapi) => {
  const knex = strapi.db.connection;
  const table = 'components_menu_links';

  if (!(await knex.schema.hasTable(table))) return;

  const rows: Array<{ id: number; url: string | null }> = await knex(table)
    .whereNull('nav_type')
    .select('id', 'url');

  for (const { id, url } of rows) {
    const value = (url ?? '').trim();
    const navType = value.startsWith('#')
      ? 'anchor'
      : /^https?:\/\//i.test(value)
        ? 'external'
        : 'internal';
    await knex(table).where({ id }).update({ nav_type: navType });
  }

  if (rows.length > 0) {
    strapi.log.info(`[menu] navType completado en ${rows.length} link(s) del menú`);
  }
};

/**
 * Campos que el admin siempre debe mostrar y dejar editar. Si la configuración
 * del Content Manager guardada en la BD (distinta en cada ambiente) los dejó
 * ocultos o fuera del formulario, se restauran al arrancar.
 */
const REQUIRED_EDIT_FIELDS: Record<string, string[] | 'all'> = {
  // 'all': todos los campos del componente (el admin dejaba varios con "No permissions to see this field")
  'menu.link': 'all',
  'menu.dropdown-item': 'all',
  'footer.footer': 'all',
};

/**
 * Los single types Home y Footer mostraban su documentId (texto aleatorio) como título en el
 * admin porque no tenían ningún campo de texto. Ahora tienen `titulo` y se usa como campo principal.
 */
const TITLE_FIELD_TYPES = ['api::inicio.inicio', 'api::footer.footer'];

const ensureTitleField = async (strapi: Core.Strapi) => {
  const service: any = strapi.plugin('content-manager')?.service('content-types');
  for (const uid of TITLE_FIELD_TYPES) {
    try {
      const model: any = strapi.contentType(uid as any);
      const default_ = model.attributes.titulo?.default;
      if (!default_) continue;

      const table = strapi.db.metadata.get(uid).tableName;
      const updated = await strapi.db.connection(table).whereNull('titulo').update({ titulo: default_ });
      if (updated) strapi.log.info(`[admin] ${uid}: titulo completado en ${updated} fila(s)`);

      if (!service) continue;
      const conf = await service.findConfiguration(model);
      if (conf.settings.mainField === 'titulo') continue;
      await service.updateConfiguration(model, {
        settings: { ...conf.settings, mainField: 'titulo' },
        metadatas: conf.metadatas,
        layouts: conf.layouts,
      });
      strapi.log.info(`[admin] ${uid}: campo principal = titulo`);
    } catch (error) {
      strapi.log.warn(`[admin] No se pudo fijar el título de ${uid}: ${(error as Error).message}`);
    }
  }
};

/**
 * Etiquetas y ayudas en español para los campos nuevos del admin. Solo se aplican si el campo
 * todavía tiene la etiqueta por defecto (el nombre técnico), para no pisar lo que edite el equipo.
 */
const FIELD_LABELS: Record<string, Record<string, { label: string; description: string }>> = {
  'footer.footer': {
    imagen: {
      label: 'Imagen del footer',
      description: 'Foto que se integra al footer. Se recomienda una imagen horizontal.',
    },
    imagenModo: {
      label: 'Cómo se muestra la imagen',
      description: 'fondo: la imagen queda detrás del contenido del footer. arriba: se muestra como una tira encima del footer.',
    },
    imagenOscurecer: {
      label: 'Oscurecer la imagen de fondo',
      description: 'Qué tanto se oscurece la foto para que el texto del footer se lea (solo con modo "fondo").',
    },
  },
};

/** Las entradas creadas antes de agregar los selectores del footer quedan sin valor: se completan con el valor por defecto. */
const backfillFooterImageModes = async (strapi: Core.Strapi) => {
  const knex = strapi.db.connection;
  const table = 'components_footer_footers';
  if (!(await knex.schema.hasTable(table))) return;
  if (!(await knex.schema.hasColumn(table, 'imagen_modo'))) return;
  const a = await knex(table).whereNull('imagen_modo').update({ imagen_modo: 'fondo' });
  const b = await knex(table).whereNull('imagen_oscurecer').update({ imagen_oscurecer: 'medio' });
  if (a || b) strapi.log.info('[footer] imagenModo / imagenOscurecer completados con su valor por defecto');
};

const ensureEditableFields = async (strapi: Core.Strapi) => {
  const service: any = strapi.plugin('content-manager')?.service('components');
  if (!service) return;

  for (const [uid, fields] of Object.entries(REQUIRED_EDIT_FIELDS)) {
    try {
      const schema = service.findComponent(uid);
      if (!schema) continue;

      const conf = await service.findConfiguration(schema);
      const inLayout = new Set<string>(conf.layouts.edit.flat().map((f: { name: string }) => f.name));

      const names = fields === 'all'
          ? Object.keys(schema.attributes).filter((n) => !['id', 'documentId'].includes(n))
          : fields;
      const toFix = names.filter((name) => {
        if (!schema.attributes[name]) return false;
        const edit = conf.metadatas[name]?.edit;
        return !inLayout.has(name) || edit?.visible === false || edit?.editable === false;
      });
      const labels = FIELD_LABELS[uid] ?? {};
      const toLabel = Object.keys(labels).filter(
        (name) => schema.attributes[name] && (conf.metadatas[name]?.edit?.label ?? name) === name,
      );
      if (toFix.length === 0 && toLabel.length === 0) continue;

      const metadatas = { ...conf.metadatas };
      for (const name of toLabel) {
        metadatas[name] = {
          ...metadatas[name],
          edit: { ...(metadatas[name]?.edit ?? {}), ...labels[name] },
        };
      }
      for (const name of toFix) {
        metadatas[name] = {
          ...metadatas[name],
          edit: { ...(metadatas[name]?.edit ?? {}), visible: true, editable: true },
        };
      }
      const missing = toFix.filter((name) => !inLayout.has(name));
      const edit = [...conf.layouts.edit, ...missing.map((name) => [{ name, size: 6 }])];

      await service.updateConfiguration(schema, {
        settings: conf.settings,
        metadatas,
        layouts: { ...conf.layouts, edit },
      });
      strapi.log.info(`[admin] ${uid}: formulario actualizado (campos: ${toFix.join(', ') || '-'}; etiquetas: ${toLabel.join(', ') || '-'})`);
    } catch (error) {
      strapi.log.warn(`[admin] No se pudo revisar el formulario de ${uid}: ${(error as Error).message}`);
    }
  }
};

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await backfillMenuNavType(strapi);
    await backfillFooterImageModes(strapi);
    await ensureEditableFields(strapi);
    await ensureTitleField(strapi);
  },
};
