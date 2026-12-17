# Despliegue y actualizaciones

Cómo se publica FMGM, qué rama va a qué entorno y cómo actualizar dependencias sin romper nada.

---

## Entornos (Railway, proyecto `zesty-happiness`)

| Servicio | Repo y rama | URL | Uso |
|----------|-------------|-----|-----|
| `fmgm-server` | `fpena-ss/fmgm-server`, `main` | `https://fmgm-server.up.railway.app` | Strapi (API + admin). **Producción** |
| `fmgm-ui` | `fpena-ss/fmgm-ui`, `main` | `https://fmgm.up.railway.app` | Sitio actual. **Producción** |
| `fmgm-ui-rediseno` | `fpena-ss/fmgm-ui`, `rediseno-ui` | `https://fmgm-ui-rediseno-production.up.railway.app` | Instancia de **pruebas** del rediseño; usa el mismo backend y **no** reemplaza a producción |

Cada push a la rama redespliega su servicio (30 s a 3 min). Un despliegue fallido no tumba el anterior: sigue sirviendo hasta que el nuevo pase.

### Variables y almacenamiento

- **Servidor:** `DATABASE_CLIENT`, `DATABASE_URL` (PostgreSQL), `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, `NODE_ENV`, `CLIENT_URL`. Los valores no se guardan en el repo.
- **Frontend:** `VITE_API_URL` (apunta al servidor, sin barra final), leída en el build y en el servidor Node (`pnpm start` → `server/index.mjs`, ver `fmgm-ui/docs/seo.md`). En la instancia de pruebas además `NOINDEX=true` para que Google no la indexe.
- **Archivos subidos:** volumen de Railway montado en `/app/public/uploads` del servidor. Sin ese volumen las imágenes se pierden en cada despliegue.
- **Node:** ambos proyectos fijan Node 22 con `.node-version` y `engines` (Railway ya no usa Node 20).

---

## Reglas de despliegue

1. **Nada a producción sin aprobación explícita.**
2. **Servidor primero, frontend después.** Si el frontend pide un componente que el servidor aún no conoce, Strapi responde 400 y la página falla.
3. `rediseno-ui` solo redespliega la instancia de pruebas; `main` del frontend redespliega producción.
4. Cambios en el contenido de producción (páginas, menú) se hacen desde el admin de producción, no desde el código.

Ramas del rediseño del frontend: `rediseno-ui` (vigente, desplegada en pruebas), `rediseno-ui-v3` y `rediseno-ui-cd` (alternativas descartadas por ahora). Producción conserva el diseño anterior hasta decidir cuál adoptar.

---

## Actualizar Strapi

Versión actual: **5.67.0**. Dentro de la misma versión mayor no hay cambios incompatibles.

```bash
cd fmgm-server
# 1. Respaldar la base local y las subidas
sqlite3 .tmp/data.db ".backup 'respaldo.db'" && cp -R public/uploads respaldo-uploads
# 2. Rama aparte y simulación
git checkout -b actualizar-strapi
npx @strapi/upgrade to <versión> --dry
# 3. Actualizar con la herramienta oficial (nunca editar versiones a mano)
npx @strapi/upgrade to <versión>
# 4. Arrancar y probar
npm run dev
```

Qué comprobar antes de subir: que Strapi arranque sin errores, que el admin abra y muestre la Biblioteca de medios, guardar y publicar un registro (por ejemplo “Colores y fuentes”), y que la API pública devuelva los mismos conteos que antes. Después de subir, repetir la revisión contra producción y confirmar la versión de Node en los registros (`Version 5.x (node v22…)`).

Antes de actualizar mira las notas de versión: a partir de 5.59 se exige Node ≥ 22.19 y 5.61 eliminó el soporte de Node 20.

## Actualizar el frontend

```bash
cd fmgm-ui
pnpm update --store-dir ./.pnpm-store      # dentro de los rangos de package.json
pnpm lint && pnpm exec tsc -b && pnpm build
```

Saltos de versión mayor (ESLint, Vite, TypeScript) se hacen de a uno, revisando los requisitos de Node y los peer dependencies de los plugins. Pendiente: TypeScript 7 (`typescript-eslint` solo acepta hasta 6.0) y `@types/node` 26.

## Vulnerabilidades

`npm audit fix` (sin `--force`) aplica solo arreglos compatibles. Las que queden vienen de dependencias internas de Strapi y las corrige una versión nueva de Strapi; **no** aceptar la sugerencia de npm de “arreglar” bajando a Strapi 4. Repetir la revisión en cada actualización.

---

## Si algo falla

- **Despliegue fallido:** producción sigue en la versión anterior. Revisa el diagnóstico en Railway y corrige o revierte el commit.
- **Admin o API rotos tras actualizar:** vuelve al commit anterior en `main` (`git revert`) y espera el redespliegue; la base de datos no cambia en actualizaciones menores.
- **Imágenes que desaparecen:** revisa que el volumen siga montado en `/app/public/uploads`.
