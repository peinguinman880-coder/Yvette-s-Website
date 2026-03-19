const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const port = Number(process.env.PORT) || 3001;
const root = __dirname;
const publicDir = path.join(root, 'public');
const viewsDir = path.join(root, 'views');

const pages = {
  '/': 'landing.html',
  '/landing': 'landing.html',
  '/resonance': 'index.html',
  '/index': 'index.html',
  '/timeline': 'timeline.html',
  '/dreamworld': 'dreamworld.html',
  '/pet-cafe': 'pet-cafe.html',
  '/garden': 'garden.html',
  '/time-capsule': 'time-capsule.html',
  '/future': 'future.html',
  '/flower-studio': 'flower-studio.html',
  '/memory-game': 'memory-game.html',
  '/flute-garden': 'flute-garden.html',
  '/404': '404.html'
};

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function sendFile(res, filePath, status = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(status, {
      'Content-Type': types[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache, no-store, must-revalidate'
    });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://localhost:${port}`);
  const pathname = decodeURIComponent(reqUrl.pathname.replace(/\/+$/, '') || '/');

  if (pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, app: 'resonance-anniversary-site-v13-stable', port }));
    return;
  }

  if (pathname.startsWith('/public/')) {
    const requested = path.normalize(path.join(root, pathname));
    if (!requested.startsWith(publicDir)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }
    sendFile(res, requested);
    return;
  }

  const page = pages[pathname];
  if (page) {
    sendFile(res, path.join(viewsDir, page));
    return;
  }

  sendFile(res, path.join(viewsDir, '404.html'), 404);
});

server.listen(port, () => {
  console.log(`Resonance anniversary site v12 running on http://localhost:${port}`);
});
