# Build Notes — V1

## Current implemented scope

This first package is the balanced build foundation:

- Next.js local web app
- Dark Railway/Linear-style dashboard
- Prisma schema for Railway Postgres
- Seeded Soft Hands campaign rules, ideas, shot requests, release queue, and media registry
- Rule-based scoring and approval logic
- Super Agent diagnosis endpoint
- Folder creation script for local media organization

## Permissions/credentials needed later

Do not paste secrets into chat. Add them only to `.env` locally.

Needed:

1. Railway Postgres `DATABASE_URL`
2. OpenAI API key for true AI review/agent decisions
3. Platform API/OAuth credentials later if direct posting is possible:
   - Instagram/Meta
   - TikTok
   - YouTube
   - Facebook
   - Threads/X if supported
4. Local media folder path
5. Optional FFmpeg installation for edit/export engine

## Current safety/approval defaults

Approval required for:

- trailer/proof/full film posts
- added music/audio outside supplied media
- color/grain/film-look changes
- clip length changes
- combining clips
- Dalia/Grayson truth
- Harlan ending
- physical-world missions
- Gideon-style creepy outreach/comment/DM responses
- realistic public documents that could confuse people

Auto eligible:

- safe BTS
- spoiler 0-1 identity/evidence
- basic captions
- crops/reframes
- title cards/watermarks
- evidence labels
- fake brand graphics with safe overlay/disclaimer strategy

## Next coding layer

The next layer should add:

1. Real CRUD forms for Ideas/Media/Shot Requests
2. Local file drag/drop and folder watcher
3. FFmpeg edit/export pipeline
4. AI scorecard calls
5. Approval modal
6. Export package generator
7. Manual metric entry and learning report
