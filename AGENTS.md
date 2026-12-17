# FMGM — Backend (fmgm-server)

Strapi 5.67 (CMS headless, Node ≥ 22.19, TypeScript, npm). Sirve la API REST y el panel de administración en español de la Fundación MGM. El frontend vive en `../fmgm-ui` (repositorio aparte).

## Comandos

```bash
npm install
npm run dev              # http://localhost:1337  (admin: /admin, API: /api)
npm run build            # compila el admin
npm run upgrade:dry      # simula actualizar Strapi
```

Desarrollo usa SQLite (`.tmp/data.db`); producción, PostgreSQL. Variables en `.env` (ver `.env.example`).

## Dónde está cada cosa

- `src/api/<tipo>/content-types/<tipo>/schema.json`: content types (single y collection).
- `src/components/{sections,menu,footer,forms,about}/*.json`: componentes. Los bloques de página son `sections.*`.
- `src/admin-labels.ts`: nombres, etiquetas y descripciones en español de cada campo. Se aplican en `bootstrap` (`applyFieldLabels` en `src/index.ts`) sin pisar ediciones manuales.
- `src/index.ts`: `register`/`bootstrap` (permisos por defecto, etiquetas, campo título de single types).
- `src/plugins/color-picker`: plugin local para los colores del tema.
- `types/generated/`: tipos que Strapi regenera al arrancar; no editar a mano.
- `docs/`: documentación (`backend.md`, `despliegue.md`, `contexto-tecnico.md`, `inicio-rapido.md`).

## Al tocar el modelo de contenido

- Agrega el componente a **todos** los `Body` que deban usarlo (`inicio`, `about-us`, `contact-us`, `tienda`, `linea`, `pagina`).
- Agrega etiquetas en español en `src/admin-labels.ts`.
- Strapi reinicia solo en desarrollo; revisa que el rol Public tenga `find`/`findOne` y que el contenido esté publicado.
- Un componente que existe en un `Body` pero no en el servidor desplegado provoca error al arrancar: no quites componentes que ya estén en uso.
- Actualiza `docs/backend.md` si cambia el modelo.

## Verificar un cambio

1. `npm run dev` arranca sin errores.
2. El admin abre; guarda y publica un registro.
3. `curl -sg 'localhost:1337/api/<tipo>?populate=*'` responde 200 (usa `-g` con corchetes).
4. Skill `revisar-antes-de-subir` para el cierre.

## Skills y agentes disponibles

Skills en `.claude/skills/` (Claude Code) y reglas en `.cursor/rules/` (Cursor). Agentes en `.claude/agents/`.

## Reglas que no se rompen

1. **Nada a producción sin aprobación explícita de la persona.** Hacer `git push` a `main` redespliega producción (también si solo cambia documentación). Antes de subir, pregunta.
2. **Servidor antes que frontend.** Si el frontend pide un componente que el servidor aún no conoce, Strapi responde 400 y la página falla.
3. **No guardar secretos** (claves, tokens, `.env`, contraseñas) en el repo ni en mensajes. Las sesiones del admin se usan por cookie; nunca imprimir tokens.
4. **No renombrar nombres técnicos de la API** (por ejemplo `sections.silder-section` se escribe así a propósito). Los nombres en español son solo `displayName` y etiquetas.
5. **El contenido de producción se edita desde su admin**, no desde el código. No sobrescribir borradores que la persona no pidió tocar.
6. **Cambiar un schema implica tocar los dos repos** (ver la skill `agregar-bloque-contenido`).
7. Archivos personales de la persona (Descargas, comprobantes) no se suben ni se usan como contenido.

## Entornos (Railway)

| Servicio | Rama | Qué es |
|----------|------|--------|
| `fmgm-server` | `main` de fmgm-server | API y admin de producción |
| `fmgm-ui` | `main` de fmgm-ui | Sitio de producción (diseño anterior) |
| `fmgm-ui-rediseno` | `rediseno-ui` de fmgm-ui | Instancia de pruebas del rediseño, mismo backend |

Detalle y procedimientos: `fmgm-server/docs/despliegue.md`.

## Idioma y estilo

- Documentación, mensajes de commit y textos de la interfaz en **español**.
- Código (identificadores) en inglés o español según el archivo existente; seguir lo que haya alrededor.
- Commits cortos y descriptivos. Revisar con `git status` antes de commitear y no incluir archivos generados no deseados.
