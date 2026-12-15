# PostIt — Homework 4

The Vue frontend lives in `frontend/`. Use Node.js 22.18+ on the 22.x line or 24.12+.

```sh
cd frontend
npm ci
npm run dev
```

Open http://localhost:8080. Run `npm run build` from the same directory to build the frontend.

The feed starts empty. Registration is disabled until authentication is connected.
The add and edit pages expect a separate API at `http://localhost:3000/api/posts`.
They send the post body as JSON and include cookies. The backend is not part of this step.
