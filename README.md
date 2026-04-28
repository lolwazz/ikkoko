# Radical Bare Server

A Bare server for use with the Radical proxy.

## Run locally
```
npm install
npm start
```

Then point your UV config's `bare` field at `http://localhost:8080/bare/`.

## Deploy to Render (free)
1. Push these 3 files (package.json, index.js, README.md) to a GitHub repo.
2. Go to https://render.com → New → Web Service.
3. Connect the repo.
4. Settings:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Plan: Free
5. Click Create Web Service.
6. Wait 2-3 min. You'll get a URL like `https://radical-bare-xxx.onrender.com`.
7. Edit `uv/uv.config.js` in your Radical site:
   ```
   bare: 'https://radical-bare-xxx.onrender.com/bare/',
   ```
   (note the `/bare/` at the end — important)

## Notes
- Free Render tier sleeps after 15 min of inactivity. First request after sleep takes ~30s.
- For zero cold-start, upgrade Render to $7/mo, or use Fly.io / Railway / a VPS.
