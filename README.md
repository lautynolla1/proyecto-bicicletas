# Bicicletas API

API REST de bicicletas compartidas. Stack: **Express + TypeScript + MongoDB (Mongoose)**.

## Requisitos

- [Node.js 20+](https://nodejs.org/)
- MongoDB corriendo localmente o en Atlas

## Instalación

```bash
npm install
cp .env.example .env
# editá .env con tu MONGO_URI y JWT_SECRET
npm run dev
```

La API queda en `http://localhost:3000`.

### Cargar bicicletas de ejemplo (opcional)

```bash
npx ts-node src/seed.ts
```

## Endpoints

| Método | Ruta                              | Auth | Descripción                              |
|--------|-----------------------------------|------|-------------------------------------------|
| POST   | `/api/users/register`             | No   | Registrar usuario                         |
| POST   | `/api/users/login`                | No   | Login (devuelve JWT)                      |
| GET    | `/api/bicycles/available`         | Sí   | Ver bicicletas disponibles                |
| POST   | `/api/trips/start`                | Sí   | Retirar bicicleta (genera unlockCode)     |
| PATCH  | `/api/trips/:tripId/finish`       | Sí   | Finalizar viaje                           |
| GET    | `/api/trips/history`              | Sí   | Historial de viajes del usuario           |

Las rutas con auth requieren el header:
```
Authorization: Bearer <token>
```

## Ejemplos

### 1. Registro
```http
POST /api/users/register
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "miClaveSegura123"
}
```

### 2. Login
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "miClaveSegura123"
}
```
Respuesta:
```json
{
  "token": "eyJhbGciOi...",
  "user": { "id": "...", "name": "Juan Pérez", "email": "juan@example.com" }
}
```

### 3. Ver bicicletas disponibles
```http
GET /api/bicycles/available
Authorization: Bearer eyJhbGciOi...
```

### 4. Retirar bicicleta
```http
POST /api/trips/start
Authorization: Bearer eyJhbGciOi...
Content-Type: application/json

{
  "bicycleId": "6a3d9d8853897ada2e345097"
}
```
Respuesta (el `unlockCode` se muestra una sola vez):
```json
{
  "tripId": "...",
  "bicycleCode": "BIKE-001",
  "unlockCode": "0492",
  "startStation": "North Station",
  "startedAt": "2026-06-26T18:00:00.000Z"
}
```

### 5. Finalizar viaje
```http
PATCH /api/trips/6a.../finish
Authorization: Bearer eyJhbGciOi...
Content-Type: application/json

{
  "endStation": "South Station"
}
```

### 6. Historial de viajes
```http
GET /api/trips/history
Authorization: Bearer eyJhbGciOi...
```

## Reglas de negocio

- La contraseña se guarda hasheada con **bcrypt** (nunca en texto plano).
- El login devuelve un **JWT** que expira según `JWT_EXPIRES_IN` (`.env`).
- Un usuario **no puede tener dos viajes activos** a la vez.
- El `unlockCode` se genera al azar (4 dígitos) en cada retiro y solo es válido para ese viaje; se borra al finalizar.
- Al finalizar el viaje, la bicicleta vuelve a `AVAILABLE` y su `currentStation` se actualiza a la estación de destino.

## Estructura del proyecto

```
src/
  app.ts
  config/database.ts
  middleware/auth.middleware.ts
  user/      -> registro y login
  bicycle/   -> listado de bicicletas disponibles
  trip/      -> retirar, finalizar, historial
  seed.ts    -> carga bicicletas de ejemplo
```
