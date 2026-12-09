# One image: builds the React app, then serves it and the API with FastAPI.
FROM node:22-slim AS web
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM python:3.13-slim
RUN pip install --no-cache-dir uv==0.11.32
WORKDIR /app/backend
COPY backend/pyproject.toml backend/uv.lock backend/.python-version ./
RUN uv sync --frozen --no-dev --no-install-project
COPY backend/ ./
COPY --from=web /app/frontend/dist /app/frontend/dist
# /data holds the SQLite file and uploaded images; mount a persistent disk there.
RUN mkdir -p /data/uploads
ENV FRONTEND_DIST=/app/frontend/dist \
    DATABASE_URL=sqlite:////data/landing.db \
    UPLOAD_DIR=/data/uploads \
    PRODUCTION=true \
    PORT=8000
EXPOSE 8000
CMD ["sh", "-c", "exec .venv/bin/uvicorn main:app --host 0.0.0.0 --port ${PORT} --proxy-headers --forwarded-allow-ips='*'"]
