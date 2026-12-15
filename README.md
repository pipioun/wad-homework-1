# PostIt — WAD Homework 4

PostIt is a shared feed built with Vue 3, Express and PostgreSQL. Sign up or log in to read, create, edit and delete posts. All signed-in users share the same posts. The Contacts page is public.

## Requirements

- Branch `homework-4`
- Node.js 22.18 or later in the 22.x series, or Node.js 24.12 or newer, with npm
- A running PostgreSQL server and a database user with permission to create tables

## 1. Set up PostgreSQL and the backend

Create an empty database named `homework4` in pgAdmin or with `createdb homework4`. Use a dedicated database because **Delete All removes every post in the feed**.

In the first terminal, start at the repository root. Run these setup commands once.

```sh
cd backend
npm ci
cp .env.example .env
```

Edit `backend/.env` using the [example configuration](backend/.env.example). Keep this file local.

| Setting | Value |
| --- | --- |
| `DB_USER`, `DB_PASSWORD` | Your PostgreSQL username and password |
| `DB_HOST`, `DB_PORT` | `localhost` and `5432` for a default local installation |
| `DB_NAME` | `homework4` |
| `JWT_SECRET` | A private random value. Generate one with `openssl rand -hex 32` and paste the output here. |
| `PORT` | `3000` |
| `FRONTEND_URL` | `http://localhost:8080` |

Run the following command from `backend/` and leave this terminal open.

```sh
npm start
```

On startup, the backend creates the `users` and `posts` tables if needed. Open [the API root](http://localhost:3000/) and check for the message `Backend is running`.

## 2. Start the frontend

Open a second terminal at the repository root.

```sh
cd frontend
npm ci
npm run dev
```

Open [PostIt](http://localhost:8080/) using `localhost` so the browser origin matches `FRONTEND_URL`. The app uses an HTTP-only JWT cookie for authentication.

On later runs, start PostgreSQL, run `npm start` in `backend/` and run `npm run dev` in `frontend/`. Stop each Node.js process with Ctrl+C.

## 3. Check the application

### Test accounts

Use these credentials for local testing only. On a fresh database, register each account through [Sign Up](http://localhost:8080/signup). Log out between registrations.

| Email | Password |
| --- | --- |
| `test@test.de` | `test1` |
| `test2@test.de` | `test2` |

### Test steps

1. Open the homepage while signed out. You should reach the login page. Check that [Contacts](http://localhost:8080/contacts) opens without signing in.
2. Log in with the first test account. The app should open the feed automatically.
3. Choose **Add Post**, enter text and save. Reload the page to verify that the post persists.
4. Open a post, update it and check the new text in the feed. Open it again and delete it.
5. In a test database, create two posts and confirm **Delete All**. The feed should be empty after a reload.
6. Log out and try opening the homepage again. Verify that an incorrect password shows an error and that the correct password restores access.
