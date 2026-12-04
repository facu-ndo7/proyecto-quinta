# server

Servidor Express + TypeScript.

## Primeros pasos

1. `npm install` — instala las dependencias.
2. `npm run dev` — inicia el servidor en modo desarrollo con recarga automática.

El servidor escucha por defecto en `http://localhost:4000` (configurable con la variable `PORT`).

## Scripts disponibles

- `npm run dev` — ejecuta `src/index.ts` en modo desarrollo con `tsx watch`.
- `npm run build` — compila el proyecto a `dist/` con TypeScript.
- `npm start` — ejecuta la versión compilada desde `dist/index.js`.

## Endpoints

- `GET /api/health` — comprueba que el servidor está funcionando.

## Variables de entorno

Copia `.env.example` a `.env` y ajusta los valores según sea necesario.
