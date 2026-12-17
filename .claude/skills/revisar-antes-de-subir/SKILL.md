---
name: revisar-antes-de-subir
description: Checklist de calidad del servidor Strapi de FMGM antes de commitear o subir (arranque, admin, escritura, API y orden de despliegue). Úsala al terminar un cambio en schemas, componentes, etiquetas o configuración del servidor.
---

# Revisar antes de subir (servidor)

1. `git status` y `git diff --stat`: solo lo esperado. `types/generated/*` puede cambiar solo al regenerar; `.tmp/`, `public/uploads/` y `.env` no se commitean.
2. Arranque: `npm run dev` sin errores en el log (busca `Error`, `Cannot`, componentes desconocidos).
3. Admin: abre `http://localhost:1337/admin`, entra a un single type y a una colección, **guarda y publica** un registro y confirma que las etiquetas salen en español.
4. API pública (usa `-g` con corchetes):
   ```bash
   for e in about-us inicio footer header-menu theme tienda; do curl -s localhost:1337/api/$e | head -c 120; echo; done
   curl -sg 'localhost:1337/api/paginas?pagination[pageSize]=1'
   ```
   Los conteos de líneas, proyectos, productos y páginas deben ser los mismos de antes del cambio.
5. Si cambiaste el modelo: `src/admin-labels.ts` al día, componente en todos los `Body` necesarios, `docs/backend.md` actualizado, y avisa que **el frontend que use el cambio se despliega después**.
6. Commit en español. **No hagas push sin preguntar**: `main` redespliega producción (~2–3 min).
7. Tras el despliegue: estado `SUCCESS` en Railway, versión y Node en el log de arranque (`Version 5.x (node v22…)`), API y admin de producción responden, y el sitio público carga sin imágenes rotas.
