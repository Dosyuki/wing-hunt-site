// static preview server for local checking only: node serve.js
const http = require("http"), fs = require("fs"), path = require("path");
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".svg": "image/svg+xml" };
http.createServer((req, res) => {
  const p = path.join(__dirname, decodeURIComponent(req.url.split("?")[0]).replace(/\/$/, "/index.html"));
  if (!p.startsWith(__dirname)) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (e, d) => { res.writeHead(e ? 404 : 200, { "Content-Type": types[path.extname(p)] || "application/octet-stream" }); res.end(e ? "not found" : d); });
}).listen(4173, () => console.log("http://localhost:4173"));
