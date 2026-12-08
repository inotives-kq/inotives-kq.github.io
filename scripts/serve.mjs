// Local preview of the static export in out/, served the way GitHub Pages
// serves it: /about redirects to /about/, /about/ serves about/index.html,
// and anything missing gets 404.html with a 404 status.
// Usage: pnpm preview (build + serve) or pnpm serve (serve the existing out/).
import fs from "node:fs";
import path from "node:path";
import express from "express";

const root = path.resolve(import.meta.dirname, "..", "out");
const port = Number(process.env.PORT ?? 4173);

if (!fs.existsSync(path.join(root, "index.html"))) {
  console.error("No build found in out/. Run `pnpm build` first, or use `pnpm preview`.");
  process.exit(1);
}

const app = express();

app.use((req, res, next) => {
  res.on("finish", () => console.log(`${res.statusCode} ${req.method} ${req.originalUrl}`));
  next();
});

// No caching, so a rebuild shows up on the next reload.
app.use(express.static(root, { extensions: ["html"], etag: false, lastModified: false, setHeaders: (res) => res.set("Cache-Control", "no-store") }));

app.use((req, res) => {
  res.status(404).sendFile(path.join(root, "404.html"));
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Serving out/ at http://localhost:${port}`);
});
