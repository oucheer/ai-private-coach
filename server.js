/**
 * 零第三方依赖的生产静态服务器
 * 默认提供 npm run build 生成的 dist/ 目录（支持无后缀路径与子目录部署）
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIST_DIR = path.join(ROOT, 'dist');
const SERVE_ROOT = fs.existsSync(DIST_DIR) ? DIST_DIR : ROOT;
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function safeResolve(urlPath, root) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch (e) {
    return null;
  }
  const clean = path.normalize(decoded).replace(/^([/\\])+/, '');
  const full = path.resolve(root, clean);
  if (full !== root && !full.startsWith(root + path.sep)) return null;
  return full;
}

function findFile(urlPath) {
  const rel = urlPath === '/' ? '/index.html' : urlPath;
  const candidates = [rel];
  if (!rel.endsWith('.html') && !path.extname(rel)) {
    candidates.push(rel + '.html');
  }
  for (const c of candidates) {
    const p = safeResolve(c, SERVE_ROOT);
    if (!p) continue;
    try {
      if (fs.statSync(p).isFile()) return p;
    } catch (e) {}
  }
  return null;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let pathname;
  try {
    pathname = new URL(req.url, 'http://localhost').pathname;
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (SERVE_ROOT === ROOT && pathname !== '/server.js') {
    res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
    const msg = '尚未生成构建产物。请先执行 npm install && npm run build，再运行 npm start；开发调试请使用 npm run dev。';
    res.end(req.method === 'HEAD' ? undefined : msg);
    return;
  }

  const filePath = findFile(pathname);
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(req.method === 'HEAD' ? undefined : '404 Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const isHashedAsset = filePath.includes(path.sep + 'assets' + path.sep) && /\.[a-f0-9]{8}\./i.test(path.basename(filePath));
  const cacheControl = ext === '.html'
    ? 'no-cache'
    : isHashedAsset ? 'public, max-age=31536000, immutable' : 'public, max-age=3600';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff'
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(filePath)
    .on('error', () => {
      if (!res.headersSent) res.writeHead(500);
      res.end();
    })
    .pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log('企业家专属 AI 私人教练网站已启动（目录：' + path.relative(ROOT, SERVE_ROOT) + '）：');
  console.log('  本机访问：http://localhost:' + PORT);
  console.log('  监听地址：' + HOST + ':' + PORT);
});
