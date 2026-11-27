# Taxi-bot

O‘zbekistonga mo‘ljallangan, to‘liq taksi ekotizimi.

## Arxitektura

- **Backend:** NestJS, REST + WebSocket
- **Ma’lumotlar:** PostgreSQL + Redis
- **Mobil:** Flutter — yo‘lovchi va haydovchi
- **Admin:** Next.js
- **Xarita:** Yandex Maps
- **Deploy:** Docker Compose

## Tuzilma

```text
apps/
  api/          NestJS backend
  admin/        Next.js admin panel
  rider/        Flutter yo‘lovchi ilovasi
  driver/        Flutter haydovchi ilovasi
packages/shared/ Umumiy modelllar va konfiguratsiya
```

## Ishga tushirish

```bash
docker compose up --build
```

API: `http://localhost:3001`
Admin: `http://localhost:3000`
PostgreSQL: `localhost:5432`
Redis: `localhost:6379`
