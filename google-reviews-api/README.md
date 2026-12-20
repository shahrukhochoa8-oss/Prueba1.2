# Reseñas de Google

Este Worker consulta las reseñas de la ficha verificada mediante la API oficial de Google Business Profile. No lee ni extrae reseñas desde Google Maps.

## Requisitos

- Acceso de administrador al Perfil de Empresa de Google y ficha verificada.
- Google Business Profile API habilitada en un proyecto de Google Cloud.
- Credenciales OAuth con el alcance `https://www.googleapis.com/auth/business.manage` y un `refresh_token` autorizado por la cuenta administradora.
- ID de cuenta y de ubicación de Google Business Profile.
- Cuenta de Cloudflare para publicar el Worker.

## Configuración

1. Copia `.dev.vars.example` a `.dev.vars` para desarrollo local y completa los valores. `.dev.vars` está excluido de Git.
2. Desde esta carpeta, instala las dependencias con `npm install`.
3. Ejecuta las pruebas con `npm test` y el Worker local con `npm run dev`.
4. Publica el Worker con `npm run deploy`.
5. Para producción, guarda los cinco valores como secretos del Worker con Wrangler; no los pongas en `index.html`, `app.js` ni en Git.
6. Copia la URL del Worker terminada en `/api/reviews` en el atributo `content` de `<meta name="google-reviews-api-url">` dentro de `index.html`.

El endpoint pagina las reseñas y devuelve el total y la calificación promedio. Las respuestas exitosas se pueden almacenar en caché durante 15 minutos. Si la API falla, la página conserva los resúmenes actuales y muestra un aviso con el enlace a Google Maps.
