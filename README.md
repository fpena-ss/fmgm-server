# fmgm-server — Backend FMGM

CMS headless de la Fundación MGM con **Strapi 5.67** (Node ≥ 22.19, TypeScript). Expone la API REST que consume `fmgm-ui` y el panel de administración en español.

## Comandos

```bash
npm install
cp .env.example .env     # APP_KEYS, API_TOKEN_SALT, ADMIN_JWT_SECRET, TRANSFER_TOKEN_SALT, JWT_SECRET, ENCRYPTION_KEY
npm run dev              # http://localhost:1337 · admin: /admin · API: /api
npm run build            # compila el panel de administración
npm run start            # producción (sin recarga automática)
npm run upgrade:dry      # simula una actualización de Strapi
```

Desarrollo usa SQLite (`.tmp/data.db`); producción, PostgreSQL (`DATABASE_CLIENT=postgres` y `DATABASE_URL`).

## Estructura

```
src/
├── api/                 # Content types (schema, controladores, rutas, servicios)
├── components/          # Componentes: sections, menu, footer, forms, about
├── plugins/color-picker # Campo de color para el tema
├── admin-labels.ts      # Nombres, etiquetas y descripciones en español
└── index.ts             # register / bootstrap
```

## Documentación

- [Backend: content types, componentes y API](./docs/backend.md)
- [Despliegue y actualizaciones](./docs/despliegue.md)
- [Contexto técnico](./docs/contexto-tecnico.md) · [Inicio rápido](./docs/inicio-rapido.md)

Despliegue: Railway (`main` → producción). El servidor se despliega **antes** que el frontend.
