// Комнаты по коду: хозяин создаёт игру и получает код из четырёх знаков, друзья входят по нему.
// Сервер только пересылает сообщения. Сюжет, сохранение и имена живут у хозяина, поэтому перезапуск сервера ничего не стирает:
// хозяин возвращается с тем же кодом и ключом, за ним возвращаются остальные.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { randomBytes, randomInt } = require('node:crypto');
const { WebSocketServer } = require('ws');

const PROTO = 2, SEATS = 4, ROOMS = 200, LIMIT = 128 * 1024;
/** Сколько комната ждёт пропавшего хозяина. */
const WAIT = Number(process.env.WAIT ?? 120_000);
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // без похожих O0, I1, L

/** код -> { code, key, host, since, guests: Map(номер -> сокет) } */
const rooms = new Map();
/** Неудачные попытки угадать код, по адресам. */
const misses = new Map();

const put = (ws, m) => { if (ws.readyState === 1 && ws.bufferedAmount < 2e6) ws.send(typeof m === 'string' ? m : JSON.stringify(m)); };
const refuse = (ws, no, text) => { put(ws, { no, text }); ws.close(4000, no); };
const everyone = r => [...(r.host ? [[0, r.host]] : []), ...r.guests];

function newCode() { for (;;) { const c = Array.from({ length: 4 }, () => LETTERS[randomInt(LETTERS.length)]).join(''); if (!rooms.has(c)) return c; } }

function create(ws, m) {
  let r = null;
  const code = typeof m.room === 'string' ? m.room.toUpperCase() : '', key = typeof m.key === 'string' && m.key.length >= 16 ? m.key.slice(0, 64) : '';
  if (/^[A-Z2-9]{4}$/.test(code) && key) { // хозяин вернулся: после обрыва или перезапуска сервера
    r = rooms.get(code) ?? null;
    if (r && r.key !== key) r = null;
    else if (!r && rooms.size < ROOMS) rooms.set(code, (r = { code, key, host: null, since: Date.now(), guests: new Map() }));
  }
  if (!r) {
    if (rooms.size >= ROOMS) { refuse(ws, 'full', 'Сервер занят, попробуйте позже.'); return; }
    r = { code: newCode(), key: randomBytes(16).toString('hex'), host: null, since: Date.now(), guests: new Map() };
    rooms.set(r.code, r);
  }
  if (r.host && r.host !== ws) r.host.close(4001, 'replaced');
  r.host = ws; ws.room = r; ws.id = 0;
  put(ws, { hi: PROTO, room: r.code, key: r.key, id: 0, guests: [...r.guests].map(([id, g]) => [id, g.who]) });
  for (const g of r.guests.values()) put(g, { back: 1 });
}

function join(ws, m, ip) {
  const miss = misses.get(ip);
  if (miss && miss.n >= 30 && Date.now() - miss.at < 60_000) { refuse(ws, 'slow', 'Слишком много попыток. Подождите минуту.'); return; }
  const r = rooms.get(String(m.room ?? '').toUpperCase().slice(0, 8));
  if (r && !r.host) { refuse(ws, 'wait', 'Хозяин отключился. Ждём его возвращения.'); return; }
  if (!r) { misses.set(ip, { n: (miss && Date.now() - miss.at < 60_000 ? miss.n : 0) + 1, at: Date.now() }); refuse(ws, 'nobody', 'Комнаты с таким кодом нет.'); return; }
  const who = String(m.who ?? '').replace(/[^a-z0-9]/gi, '').slice(0, 40) || randomBytes(8).toString('hex');
  for (const [id, g] of r.guests) if (g.who === who) { r.guests.delete(id); g.room = null; g.close(4001, 'replaced'); put(r.host, { gone: id }); } // тот же игрок вошёл заново
  if (r.guests.size >= SEATS - 1) { refuse(ws, 'full', 'Мест больше нет: играют четверо.'); return; }
  let id = 1; while (r.guests.has(id)) id++;
  ws.room = r; ws.id = id; ws.who = who; r.guests.set(id, ws);
  put(ws, { hi: PROTO, room: r.code, id });
  put(r.host, { came: id, who });
}

function leave(ws) {
  const r = ws.room; if (!r) return;
  ws.room = null;
  if (ws.id) { if (r.guests.get(ws.id) === ws) { r.guests.delete(ws.id); if (r.host) put(r.host, { gone: ws.id }); } }
  else if (r.host === ws) {
    r.host = null; r.since = Date.now();
    for (const g of r.guests.values()) put(g, ws.bye ? { end: 1 } : { away: 1 });
    if (ws.bye) rooms.delete(r.code);
  }
  if (!r.host && !r.guests.size && ws.bye) rooms.delete(r.code);
}

// --- Обычные запросы: проверка живости и, если рядом лежит собранная игра, сама страница ---------------
const WEB = process.env.WEB_DIR ? path.resolve(process.env.WEB_DIR) : path.join(__dirname, 'web');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.bin': 'application/octet-stream' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/health') { res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store' }); res.end(JSON.stringify({ ok: 1, proto: PROTO, rooms: rooms.size })); return; }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
  let file;
  try { file = path.normalize(path.join(WEB, decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname))); } catch { res.writeHead(400).end(); return; }
  if (!file.startsWith(WEB + path.sep)) { res.writeHead(403).end(); return; }
  const br = /\bbr\b/.test(req.headers['accept-encoding'] ?? '') && fs.existsSync(file + '.br');
  fs.stat(br ? file + '.br' : file, (e, s) => {
    if (e || !s.isFile()) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); res.end(url.pathname === '/' ? 'Комнаты Trheat JS работают.' : 'Нет такого файла'); return; }
    const tag = `"${s.size.toString(36)}-${Math.floor(s.mtimeMs).toString(36)}"`, forever = url.pathname.startsWith('/assets/');
    const h = { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', etag: tag, vary: 'accept-encoding', 'cache-control': forever ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate', 'x-content-type-options': 'nosniff' };
    if (req.headers['if-none-match'] === tag) { res.writeHead(304, h).end(); return; }
    if (br) h['content-encoding'] = 'br';
    h['content-length'] = s.size; res.writeHead(200, h);
    if (req.method === 'HEAD') res.end(); else fs.createReadStream(br ? file + '.br' : file).pipe(res);
  });
});

const wss = new WebSocketServer({ server, maxPayload: LIMIT });
wss.on('connection', (ws, req) => {
  const ip = String(req.headers['x-forwarded-for'] ?? req.socket.remoteAddress ?? '').split(',')[0].trim();
  ws.alive = true; ws.room = null; ws.quota = 120; ws.at = Date.now();
  const late = setTimeout(() => { if (!ws.room) ws.close(4002, 'silent'); }, 8000);
  ws.on('pong', () => { ws.alive = true; });
  ws.on('error', () => {});
  ws.on('close', () => { clearTimeout(late); leave(ws); });
  ws.on('message', (data, binary) => {
    const now = Date.now(); ws.quota = Math.min(120, ws.quota + (now - ws.at) * 0.06); ws.at = now; // до 60 сообщений в секунду
    if (binary || --ws.quota < 0) { if (binary || ws.quota < -200) ws.close(4003, 'flood'); return; }
    let m; try { m = JSON.parse(data.toString()); } catch { ws.close(4003, 'broken'); return; }
    if (!m || typeof m !== 'object') return;
    if (!ws.room) {
      if (m.hi !== PROTO) { refuse(ws, 'old', m.hi < PROTO ? 'Ваша версия игры устарела. Скачайте новую.' : 'Сервер ещё не обновлён. Попробуйте позже.'); return; }
      if (m.do === 'create') create(ws, m); else if (m.do === 'join') join(ws, m, ip);
      return;
    }
    if (m.bye) { ws.bye = true; ws.close(1000); return; }
    if (m.d === undefined) return;
    const r = ws.room, out = JSON.stringify({ f: ws.id, d: m.d });
    if (typeof m.to === 'number') { const q = m.to === 0 ? r.host : r.guests.get(m.to); if (q && q !== ws) put(q, out); } else for (const [, q] of everyone(r)) if (q !== ws) put(q, out);
  });
});

setInterval(() => {
  for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); }
  for (const r of rooms.values()) if (!r.host && Date.now() - r.since > WAIT) { for (const g of r.guests.values()) { put(g, { end: 1 }); g.close(1000); } rooms.delete(r.code); }
  for (const [ip, q] of misses) if (Date.now() - q.at > 120_000) misses.delete(ip);
}, 20_000);

const port = Number(process.env.PORT ?? 10000);
server.listen(port, process.env.HOST ?? '0.0.0.0', () => console.log('Комнаты слушают порт', port));
