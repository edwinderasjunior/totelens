export const BRAND = {
  name: "ToteLens",
  prefix: "Tote",
  accent: "Lens",
  tagline: "See what’s inside without opening the lid.",
  subtitle: "Self-hosted, AI-powered storage tote & QR inventory.",
  domain: "totelens.local",
  liveDemoUrl: "https://totelens.edwinjr.dev",
  license: "MIT License",
  email: "hello@totelens.local",
  repoUrl: "https://github.com/edwinderasjunior/totelens",
  dockerCommand: "docker compose up -d",
  dockerCompose: `services:
  totelens:
    image: ghcr.io/totelens/totelens:latest
    container_name: totelens
    ports:
      - "3000:3000"
    environment:
      - PUBLIC_BASE_URL=http://totelens.local
      - VISION_PROVIDER=ollama
      - OLLAMA_HOST=http://ollama:11434
      - OLLAMA_MODEL=llava:13b
    volumes:
      - ./data:/app/data
      - ./uploads:/app/uploads
    restart: unless-stopped`,
} as const;
