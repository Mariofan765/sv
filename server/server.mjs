import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import pg from 'pg';

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = fileURLToPath(new URL('./public', import.meta.url));

// Пароль админки по умолчанию — переопределяется через ADMIN_PASSWORD в docker-compose
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'wedding2027';
const SESSION_COOKIE = 'admin_session';
const sessions = new Set(); // токены активных сессий (в памяти; после рестарта нужно войти заново)

const pool = new pg.Pool({
  host: process.env.PGHOST || 'db',
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE || 'wedding',
  user: process.env.PGUSER || 'wedding',
  password: process.env.PGPASSWORD || 'wedding_pass',
});

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rsvp (
      id serial PRIMARY KEY,
      name text NOT NULL,
      phone text NOT NULL,
      guests integer NOT NULL DEFAULT 1,
      attendance text NOT NULL CHECK (attendance IN ('yes', 'no')),
      transport text NOT NULL CHECK (transport IN ('bus', 'own', 'undecided')),
      return_transport text NOT NULL CHECK (return_transport IN ('bus', 'own')),
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);
}

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

async function readBody(req, limitBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(new Error('payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  return Object.fromEntries(
    header.split(';').map((p) => p.trim()).filter(Boolean).map((p) => {
      const i = p.indexOf('=');
      return [p.slice(0, i), decodeURIComponent(p.slice(i + 1))];
    }),
  );
}

function checkAuth(req) {
  if (process.env.ADMIN_DISABLED === '1') return true; // для локальной разработки без пароля
  const token = parseCookies(req)[SESSION_COOKIE];
  return Boolean(token && sessions.has(token));
}

// --- Админские эндпоинты ---

async function handleAdminLogin(req, res) {
  let password;
  try {
    password = JSON.parse(await readBody(req)).password;
  } catch {
    return sendJson(res, 400, { error: 'bad request' });
  }
  const a = Buffer.from(String(password || ''));
  const b = Buffer.from(ADMIN_PASSWORD);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return sendJson(res, 401, { error: 'invalid password' });
  }
  const token = randomBytes(32).toString('hex');
  sessions.add(token);
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'Set-Cookie': `${SESSION_COOKIE}=${token}; HttpOnly; Path=/; SameSite=Strict`,
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify({ ok: true }));
}

function validateRsvp(body) {
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const guests = Math.max(1, Math.min(6, parseInt(body.guests, 10) || 1));
  const attendance = body.attendance === 'no' ? 'no' : 'yes';
  const transport = ['bus', 'own', 'undecided'].includes(body.transport) ? body.transport : 'undecided';
  const returnTransport = body['return-transport'] === 'bus' || body.return_transport === 'bus' ? 'bus' : 'own';
  if (!name || !phone) return null;
  return [name, phone, guests, attendance, transport, returnTransport];
}

async function handleAdminList(req, res) {
  const result = await pool.query(
    'SELECT id, name, phone, guests, attendance, transport, return_transport, created_at FROM rsvp ORDER BY id DESC',
  );
  sendJson(res, 200, { rows: result.rows });
}

async function handleAdminUpdate(req, res, id) {
  const body = JSON.parse(await readBody(req));
  const values = validateRsvp(body);
  if (!values) return sendJson(res, 400, { error: 'name and phone are required' });
  const result = await pool.query(
    `UPDATE rsvp SET name = $1, phone = $2, guests = $3, attendance = $4, transport = $5, return_transport = $6
     WHERE id = $7`,
    [...values, id],
  );
  if (result.rowCount === 0) return sendJson(res, 404, { error: 'not found' });
  sendJson(res, 200, { ok: true });
}

async function handleAdminDelete(req, res, id) {
  const result = await pool.query('DELETE FROM rsvp WHERE id = $1', [id]);
  if (result.rowCount === 0) return sendJson(res, 404, { error: 'not found' });
  sendJson(res, 200, { ok: true });
}

async function handleAdminLogout(req, res) {
  const token = parseCookies(req)[SESSION_COOKIE];
  if (token) sessions.delete(token);
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'Set-Cookie': `${SESSION_COOKIE}=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0`,
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify({ ok: true }));
}

// --- Файл события для календарей (Apple/Outlook и т.д.) ---

function buildIcs() {
  // 16:00 по Москве (UTC+3) = 13:00 UTC; событие длится 5 часов
  const dtStart = '20270731T130000Z';
  const dtEnd = '20270731T180000Z';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//svadba-anny-i-alekseya.ru//Wedding Invitation//RU',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:wedding-20270731@svadba-anny-i-alekseya.ru`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    'SUMMARY:Свадьба Алексея и Анны',
    'DESCRIPTION:Сбор гостей в 15:30. Начало церемонии в 16:10.',
    'LOCATION:Ресторан «Тулинов Дом», Рамонь, Советская улица, 1',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n') + '\r\n';
}

function handleCalendar(req, res) {
  res.writeHead(200, {
    'Content-Type': 'text/calendar; charset=utf-8',
    'Content-Disposition': 'attachment; filename="wedding.ics"',
    'Cache-Control': 'no-store',
  });
  res.end(buildIcs());
}

// --- Раздача статики ---

async function serveStatic(req, res, urlPath) {
  const filePath = normalize(join(PUBLIC_DIR, decodeURIComponent(urlPath)));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403).end('Forbidden');
    return;
  }

  try {
    const data = await readFile(filePath);
    // Extensionless-файл public/admin — это HTML админки (/admin)
    const contentType = extname(filePath) ? MIME[extname(filePath)] : 'text/html; charset=utf-8';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  } catch (err) {
    if (err.code !== 'ENOENT' && err.code !== 'EISDIR') throw err;
    // SPA fallback: отдаем index.html для клиентских маршрутов
    const index = await readFile(join(PUBLIC_DIR, 'index.html'));
    res.writeHead(200, { 'Content-Type': MIME['.html'], 'Cache-Control': 'no-cache' });
    res.end(index);
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // Публичный эндпоинт формы RSVP
  if (url.pathname === '/api/rsvp') {
    if (req.method !== 'POST') return sendJson(res, 405, { error: 'method not allowed' });
    try {
      const values = validateRsvp(JSON.parse(await readBody(req)));
      if (!values) return sendJson(res, 422, { error: 'name and phone are required' });
      await pool.query(
        `INSERT INTO rsvp (name, phone, guests, attendance, transport, return_transport)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        values,
      );
      sendJson(res, 201, { ok: true });
    } catch (err) {
      console.error('rsvp insert failed:', err.message);
      sendJson(res, 500, { error: 'internal error' });
    }
    return;
  }

  // Админские API (защищены cookie-сессией после логина)
  if (url.pathname.startsWith('/api/admin')) {
    const id = url.pathname.match(/^\/api\/admin\/rsvp\/(\d+)$/)?.[1];
    try {
      if (url.pathname === '/api/admin/login' && req.method === 'POST') return await handleAdminLogin(req, res);
      if (!checkAuth(req)) return sendJson(res, 401, { error: 'unauthorized' });
      if (url.pathname === '/api/admin/rsvp' && req.method === 'GET') return await handleAdminList(req, res);
      if (id && req.method === 'PUT') return await handleAdminUpdate(req, res, id);
      if (id && req.method === 'DELETE') return await handleAdminDelete(req, res, id);
      if (url.pathname === '/api/admin/logout' && req.method === 'POST') return await handleAdminLogout(req, res);
      sendJson(res, 404, { error: 'not found' });
    } catch (err) {
      console.error('admin api failed:', err.message);
      sendJson(res, 500, { error: 'internal error' });
    }
    return;
  }

  // Файл .ics для добавления события в Apple/другой календарь
  if (url.pathname === '/api/calendar') return handleCalendar(req, res);

  if (url.pathname.startsWith('/api/')) return sendJson(res, 404, { error: 'not found' });

  try {
    await serveStatic(req, res, url.pathname === '/' ? '/index.html' : url.pathname);
  } catch (err) {
    console.error(err);
    res.writeHead(500).end('Internal server error');
  }
});

initDb()
  .then(() => {
    server.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('DB init failed:', err.message);
    process.exit(1);
  });