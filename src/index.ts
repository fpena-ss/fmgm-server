import type { Core } from '@strapi/strapi';
import { COMPONENT_LABELS, CONTENT_TYPE_LABELS, type LabelMap } from './admin-labels';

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
const TITLE_FIELD_TYPES = ['api::inicio.inicio', 'api::footer.footer', 'api::theme.theme'];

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
      if (toFix.length === 0) continue;

      const metadatas = { ...conf.metadatas };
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
      strapi.log.info(`[admin] ${uid}: formulario actualizado (campos: ${toFix.join(', ')})`);
    } catch (error) {
      strapi.log.warn(`[admin] No se pudo revisar el formulario de ${uid}: ${(error as Error).message}`);
    }
  }
};

const normalizar = (texto: string) => texto.toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * Aplica las etiquetas y ayudas en español (admin-labels.ts) a los campos del admin.
 * Solo toca campos cuya etiqueta sigue siendo la de por defecto (el nombre técnico) o cuya ayuda
 * está vacía, así que lo que edite el equipo desde "Configurar la vista" se respeta.
 */
const applyFieldLabels = async (strapi: Core.Strapi, labels: LabelMap, tipo: 'components' | 'content-types') => {
  const service: any = strapi.plugin('content-manager')?.service(tipo);
  if (!service) return;

  for (const [uid, fields] of Object.entries(labels)) {
    try {
      const schema = tipo === 'components' ? service.findComponent(uid) : strapi.contentType(uid as any);
      if (!schema) continue;

      const conf = await service.findConfiguration(schema);
      const metadatas = { ...conf.metadatas };
      const cambiados: string[] = [];

      for (const [name, texto] of Object.entries(fields)) {
        if (!schema.attributes[name]) continue;
        const edit = metadatas[name]?.edit ?? {};
        const labelPorDefecto = normalizar(edit.label ?? name) === normalizar(name);
        const sinAyuda = !edit.description;
        if (!labelPorDefecto && !(sinAyuda && texto.description)) continue;

        metadatas[name] = {
          ...metadatas[name],
          edit: {
            ...edit,
            ...(labelPorDefecto ? { label: texto.label } : {}),
            ...(sinAyuda && texto.description ? { description: texto.description } : {}),
          },
          ...(tipo === 'content-types' && labelPorDefecto && metadatas[name]?.list
            ? { list: { ...metadatas[name].list, label: texto.label } }
            : {}),
        };
        cambiados.push(name);
      }
      if (cambiados.length === 0) continue;

      await service.updateConfiguration(schema, {
        settings: conf.settings,
        metadatas,
        layouts: conf.layouts,
      });
      strapi.log.info(`[admin] ${uid}: etiquetas en español (${cambiados.join(', ')})`);
    } catch (error) {
      strapi.log.warn(`[admin] No se pudieron aplicar las etiquetas de ${uid}: ${(error as Error).message}`);
    }
  }
};

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await backfillMenuNavType(strapi);
    await backfillFooterImageModes(strapi);
    await ensureEditableFields(strapi);
    await applyFieldLabels(strapi, COMPONENT_LABELS, 'components');
    await applyFieldLabels(strapi, CONTENT_TYPE_LABELS, 'content-types');
    await ensureTitleField(strapi);
  },
};
