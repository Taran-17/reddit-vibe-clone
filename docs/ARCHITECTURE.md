# Reddit Vibe Clone Architecture (MVP)

## Goals
- Fullstack MVP: auth, subreddits, posts, comments, voting.
- JWT auth with httpOnly cookies.
- Simple API routes and Prisma-backed data model.

## Tech Stack
- Next.js App Router (frontend + API routes)
- PostgreSQL + Prisma
- JWT auth (custom, httpOnly cookie)
- Tailwind CSS

## Domains
- **Users**: authentication, profiles.
- **Subreddits**: communities created by users.
- **Posts**: authored content inside a subreddit.
- **Comments**: threaded replies on posts.
- **Votes**: up/down for posts and comments.

## Data Model
See `prisma/schema.prisma`.

Key relations:
- User 1..N Post, Comment, Vote
- Subreddit 1..N Post
- Post 1..N Comment
- Comment self-relation for threading
- Vote uniqueness per user/content

## API Surface (MVP)
- `POST /api/auth/register` create user + set JWT cookie
- `POST /api/auth/login` login + set JWT cookie
- `POST /api/auth/logout` clear JWT cookie
- `GET /api/auth/me` current user payload
- `GET /api/subreddits` list subreddits
- `POST /api/subreddits` create subreddit (auth)
- `GET /api/posts` list posts (optionally by subreddit)
- `POST /api/posts` create post (auth)
- `GET /api/health` health check

## Security Notes
- JWT stored in httpOnly cookie `rv_token`.
- Passwords hashed with bcrypt.
- Basic validation with Zod.

## Next Steps
- Comments and vote endpoints.
- Feeds: home + subreddit pages.
- Moderation basics: delete/lock.
- Search and notifications.
