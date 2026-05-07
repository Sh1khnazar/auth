# NestJS + TypeORM + Google & GitHub OAuth

## O'rnatish

```bash
npm install
cp .env.example .env
# .env faylni to'ldiring
```

## Ishga tushirish

```bash
npm run start:dev
```

## Endpointlar

| Endpoint | Tavsif |
|---|---|
| GET /auth/google | Google OAuth boshlash |
| GET /auth/google/callback | Google callback |
| GET /auth/github | GitHub OAuth boshlash |
| GET /auth/github/callback | GitHub callback |

## OAuth Credentials

**Google:**
1. https://console.cloud.google.com → yangi loyiha
2. APIs & Services → Credentials → OAuth 2.0 Client ID
3. Redirect URI: `http://localhost:3000/auth/google/callback`

**GitHub:**
1. GitHub → Settings → Developer settings → OAuth Apps
2. Callback URL: `http://localhost:3000/auth/github/callback`
