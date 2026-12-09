# Heejun Seo · Developer portfolio

A Next.js portfolio covering frontend architecture, commerce integrations and delivery. The profile agent answers questions using the projects, work history and skills described on the site.

## Run locally

```bash
npm ci
npm run dev
```

Open [localhost:3090](http://localhost:3090). The built-in profile guide works without credentials. To enable streamed AI answers, add a server-only key to `.env.local` and restart the server.

```env
OPENAI_API_KEY=your_api_key_here
```

## Update portfolio content

- `src/data/portfolio.ts` holds the work, experience, skills and education shared by the site and agent.
- `src/data/profile-guide.ts` defines the suggested questions and replies available without a model.
- `src/app/api/profile-chat/route.ts` handles model requests on the server.

Run `npm run build` and `npm run lint` to validate changes.
