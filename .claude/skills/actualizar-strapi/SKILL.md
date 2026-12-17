---
name: actualizar-strapi
description: Actualiza la versión de Strapi del servidor de FMGM de forma segura (respaldo, simulación, herramienta oficial, pruebas locales y despliegue verificado). Úsala cuando pidan actualizar Strapi, revisar vulnerabilidades del servidor o subir de versión una dependencia grande.
---

# Actualizar Strapi (servidor)

Resumen de `docs/despliegue.md`. Reglas: usar siempre `@strapi/upgrade` (no editar versiones a mano), respaldar antes y no subir a producción sin aprobación.

1. **Versiones y requisitos:** `npm view @strapi/strapi dist-tags` y `npm view @strapi/strapi@<v> engines`. Confirma que Railway usará un Node dentro del rango (`.node-version` y `engines` del `package.json`). Mismo major = sin cambios incompatibles; revisa igual las notas de versión (releases de GitHub de strapi/strapi).
2. **Respaldo:** `sqlite3 .tmp/data.db ".backup '../_backups/<fecha>/data.db'"` y copia de `public/uploads` y de `package.json` + `package-lock.json`.
3. **Rama aparte:** `git checkout -b actualizar-strapi-<fecha>`. Detén el Strapi local que hayas iniciado.
4. **Simular:** `npx @strapi/upgrade to <versión> --dry`.
5. **Aplicar:** `npx @strapi/upgrade to <versión>` (si la herramienta pide Node mayor y no hay gestor de versiones, para y pide a la persona que lo resuelva).
6. **Probar en local:** reinicia, abre el admin, guarda y publica un registro, compara la API (mismos conteos que antes) y revisa el log.
7. **Vulnerabilidades:** `npm audit fix` sin `--force`. No aceptes “arreglos” que bajen Strapi a la versión 4. Lo que quede viene de dependencias internas de Strapi.
8. **Pedir aprobación** y entonces `git push origin main`. Verifica el despliegue (SUCCESS, Node 22 en el log, API/admin de producción).
9. Actualiza `docs/backend.md` y `docs/despliegue.md` si cambió algo del procedimiento o de los requisitos.
