---
name: etiquetas-admin-espanol
description: Mantiene en español el panel de administración de Strapi de FMGM (displayName, etiquetas y descripciones de campos en admin-labels.ts). Úsala cuando se cree o cambie un content type, componente o campo, o cuando el admin muestre nombres técnicos en inglés.
---

# Etiquetas del admin en español

Archivo: `src/admin-labels.ts` — `COMPONENT_LABELS` (por categoría/nombre de componente) y `CONTENT_TYPE_LABELS` (por UID `api::x.x`). Cada campo lleva `{ label, description }`. Constantes compartidas: `ANCLA`, `ESTILO`, `URL_ENLACE`, `BLOQUES`.

## Al crear o cambiar algo
1. `displayName` del schema JSON en español (el nombre técnico/UID no cambia).
2. Agrega el componente o campo a la tabla de etiquetas, con descripción corta pensada para una persona que edita contenido (qué hace, no cómo se llama en código).
3. Reinicia Strapi: `bootstrap` ejecuta `applyFieldLabels`, que **solo** pisa una etiqueta si todavía es el nombre técnico por defecto o la descripción está vacía; lo editado a mano en el admin se respeta.
4. Verifica en `http://localhost:1337/admin` (Content Manager → editar) que salen las etiquetas y descripciones.
5. Single types sin título natural (`inicio`, `footer`, `theme`) usan un campo `titulo` interno y están en `TITLE_FIELD_TYPES` de `src/index.ts`; agrega ahí los nuevos.

Para que cambien también en producción hay que desplegar el servidor (se aplican al arrancar).
