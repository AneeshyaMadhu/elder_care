# ElderCare Platform

## Run locally

### Client
```bash
cd client
npm install
npm run dev
```

### Server
```bash
cd server
npm install
npm start
```

### Docker Compose
```bash
docker compose up --build
```

## Production notes
- Frontend is configured for a standalone Next.js build.
- Backend exposes /health for health checks and starts gracefully when MongoDB is unavailable.
- Set real environment variables before deploying to production.
