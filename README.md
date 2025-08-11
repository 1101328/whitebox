# React Router + FastAPI (JP signup/email verify + profile CRUD)

## Quick start (Dev)

```bash
docker compose up --build
```

- Web: http://localhost:5173
- API: http://localhost:8000/docs
- DB: Postgres 16

Set environment variables in `docker-compose.yml` (SMTP, JWT_SECRET).

## Email verification

- Sign up → verification email is sent (uses SMTP\_\* envs).
- The link opens `/auth/verify/:token` which calls `/auth/verify-email` and sets auth cookies.

## JP Postal lookup

- Frontend uses a fetcher to call `/misc/ziplookup?q=123-4567`, which proxies ZipCloud.
