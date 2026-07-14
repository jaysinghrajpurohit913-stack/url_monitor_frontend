# Pulse — URL Monitoring Frontend

React + Vite + Tailwind v4 + shadcn/ui SPA for the Pulse URL monitor backend.

## Local development

```bash
npm install
cp .env.example .env   # edit if your backend runs elsewhere
npm run dev            # http://localhost:8080
```

Set `VITE_API_URL` to your backend URL. On the backend, make sure CORS allows the frontend origin, e.g.:

```js
app.use(cors({
  origin: ["http://localhost:8080", "https://your-frontend.onrender.com"],
  credentials: true,
}));
```

## Deploy to Render

### Option A — Static Site (recommended)

1. Push this folder to a GitHub repo.
2. On Render → **New → Static Site** → connect the repo.
3. Settings:
   - **Build command:** `npm install && npm run build`
   - **Publish directory:** `dist`
   - **Environment variable:** `VITE_API_URL=https://your-backend.onrender.com`
4. Add a rewrite rule: `Source /*` → `Destination /index.html` (Type: Rewrite).
   (This is already configured in `render.yaml` if you use Blueprint deploys.)

### Option B — Blueprint

Push the repo including `render.yaml` and use Render's **Blueprints** to deploy.

## Environment

- `VITE_API_URL` — base URL of the backend API.

## Scripts

- `npm run dev` — start Vite dev server on port 8080
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built app locally
