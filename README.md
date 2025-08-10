# Backend Node + Express + MongoDB (lista para Render)

## Resumen
Proyecto mínimo con:
- Registro / Login (JWT)
- Ruta protegida `/api/user/me`
- Ruta stub para pagos `/api/payment`

## Pasos rápidos para desplegar en Render
1. Subir este repo a GitHub.
2. Crear un cluster en MongoDB Atlas (o usar una URI existente).
3. Crear **New -> Web Service** en Render y conectar tu repo.
4. En Environment Variables de Render, agrega:
   - `MONGODB_URI` = la connection string de Atlas
   - `JWT_SECRET` = una clave larga y segura
   - `TOKEN_EXPIRES_IN` = `7d` (opcional)
5. Render ejecutará `npm install` y `npm start`.

## Probar localmente
1. Copia `.env.example` a `.env` y rellena `MONGODB_URI` y `JWT_SECRET`.
2. `npm install`
3. `npm run dev` (usa nodemon) o `npm start`
4. Prueba endpoints en `http://localhost:3000`

## Conectar con tu app
- `POST /api/auth/register` -> body: `{ name, email, password }`
- `POST /api/auth/login` -> body: `{ email, password }` -> devuelve `{ token }`
- En tus requests protegidas: header `Authorization: Bearer <token>`
