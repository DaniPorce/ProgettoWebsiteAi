# Daniele Porcelli — Portfolio

A personal portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and next-intl. It is available in Italian, English, and Spanish.

## Run locally

Requirements: Node.js and [Ollama](https://ollama.com/) for the portfolio assistant.

```powershell
npm install
ollama pull qwen2.5:3b
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000/it`. The English and Spanish versions are at `/en` and `/es`.

The assistant sends questions to the local Ollama server at `http://127.0.0.1:11434` using `qwen2.5:3b`. Keep Ollama running while using the chat.

## Checks

```powershell
npm run lint
npm run build
```

## Deploying

The portfolio pages can be hosted on a Next.js platform such as Vercel. The chat needs an Ollama endpoint reachable from the deployed server. In a cloud deployment, `127.0.0.1` refers to that server, not your personal computer. Use a securely hosted model endpoint or disable the chat for the public deployment. Keep `.env.local` out of Git; `.env.example` contains local defaults only.
