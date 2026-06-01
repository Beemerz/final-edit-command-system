# Final Edit Command System

Local-first director/campaign hub for Soft Hands.

## What V1 includes

- Railway/Linear-style dark dashboard
- Campaign Command Center
- Idea board with scores/statuses/spoiler gates
- Media fuel tank registry
- Shot request inbox
- Release queue and approval states
- Performance loop
- Agent reasoning panel using deterministic V1 rules
- Prisma schema for Railway Postgres
- Seed data for Soft Hands

## Install

1. Install Node.js LTS.
2. Create a Railway Postgres database.
3. Copy `.env.example` to `.env`.
4. Paste Railway `DATABASE_URL` into `.env`.
5. Run:

```bash
npm install
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
npm run dev
```

Open http://localhost:3000

## Notes

V1 does not directly post to social platforms yet. Deploy buttons currently create/export deployment decisions in-app. Direct posting integrations should be added after OAuth/API credentials are available.

Original media files should be stored outside the app database. The database tracks file paths, metadata, scoring, approvals, and release history.
