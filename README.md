# Entrenador Polaco Español

Una pequeña app web estática para aprender polaco desde español, y español desde polaco.

## Qué incluye

- Cambio de dirección: español a polaco o polaco a español.
- Niveles: básico, medio, avanzado.
- Modos: palabras, imágenes, escritura y números con escucha.
- Vocabulario inicial, incluyendo partes del cuerpo.
- Puntos, racha y turnos.
- Sin login ni backend por ahora, así que se puede publicar directamente con GitHub Pages.

## Ejecutar localmente

Abre `index.html` en el navegador.

## GitHub Pages

Después de subir este repositorio a GitHub:

1. Abre los ajustes del repositorio.
2. Entra en **Pages**.
3. Elige la rama principal.
4. Usa la carpeta raíz.

GitHub publicará la app como una web estática.

## Login en GitHub

GitHub Pages solo publica archivos estáticos. Eso significa que no puede guardar usuarios, contraseñas o progreso por sí solo.

Opciones posibles:

- Sin login: guardar progreso en el navegador con `localStorage`.
- Login externo: usar Firebase, Supabase, Auth0 o Clerk.
- Login con GitHub OAuth: posible, pero necesita un backend o funciones serverless para guardar el secreto de OAuth.
- App completa más adelante: frontend en GitHub Pages y datos/progreso en Supabase o Firebase.

Para esta app, la ruta más sencilla sería empezar con progreso local y después añadir Supabase Auth cuando haga falta login real.

## Siguientes pasos posibles

- Añadir audio de pronunciación para el vocabulario.
- Añadir más categorías de vocabulario.
- Guardar progreso en el navegador.
- Añadir login y progreso compartido más adelante.
