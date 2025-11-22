# AI Review Analyzer / ReviewSense

Repositorio inicial para ReviewSense — sistema ligero para analizar reseñas con IA y dashboards.

## Setup rápido (local)

### Backend
1. Ir a `backend/`
2. Copiar `.env.example` a `.env` y completar `OPENAI_API_KEY` si lo tienes.
3. `npm install`
4. `npm run dev`

### Frontend
1. Ir a `frontend/`
2. `npm install`
3. Copiar `.env` si quieres cambiar `VITE_API_URL`
4. `npm run dev`

## Objetivos del repo
- MVP: upload CSV -> análisis de sentimiento -> dashboard simple
- Versiones: installable script (CodeCanyon), templates (Gumroad) y SaaS (Lemon Squeezy)

## Estructura
- `backend/` - API y procesamiento
- `frontend/` - UI (React + Vite)
- `docs/` - documentación
- `deployment/` - Docker, nginx, etc.