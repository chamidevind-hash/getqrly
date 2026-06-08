const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const databasePath = process.env.DATABASE_PATH || path.join(__dirname, "data", "getqrly.sqlite");

if (databasePath !== ":memory:") {
  fs.mkdirSync(path.dirname(databasePath), { recursive: true });
}

const database = new DatabaseSync(databasePath);

database.exec(`
  PRAGMA foreign_keys = ON;
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS qrcodes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    slug TEXT NOT NULL UNIQUE,
    destination_url TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TEXT,
    scan_count INTEGER NOT NULL DEFAULT 0 CHECK (scan_count >= 0),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
  );

  CREATE INDEX IF NOT EXISTS idx_qrcodes_expires_at ON qrcodes(expires_at);

  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    csrf_token TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

  CREATE TABLE IF NOT EXISTS scan_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    qrcode_id INTEGER NOT NULL,
    scanned_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    referrer TEXT,
    user_agent TEXT,
    FOREIGN KEY (qrcode_id) REFERENCES qrcodes(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_scan_events_qrcode_id ON scan_events(qrcode_id);
  CREATE INDEX IF NOT EXISTS idx_scan_events_scanned_at ON scan_events(scanned_at);
`);

const userColumns = database.prepare("PRAGMA table_info(users)").all();
if (!userColumns.some((column) => column.name === "password_hash")) {
  database.exec("ALTER TABLE users ADD COLUMN password_hash TEXT");
}

const findQrCode = database.prepare(`
  SELECT id, destination_url, expires_at
  FROM qrcodes
  WHERE slug = ?
`);

const incrementScanCount = database.prepare(`
  UPDATE qrcodes
  SET scan_count = scan_count + 1
  WHERE id = ?
`);

const createScanEvent = database.prepare(`
  INSERT INTO scan_events (qrcode_id, scanned_at, referrer, user_agent)
  VALUES (?, ?, ?, ?)
`);

const findUserByEmail = database.prepare(`
  SELECT id, email, password_hash, created_at
  FROM users
  WHERE email = ?
`);

const createUserStatement = database.prepare(`
  INSERT INTO users (email, password_hash)
  VALUES (?, ?)
`);

const createSessionStatement = database.prepare(`
  INSERT INTO sessions (user_id, token_hash, csrf_token, expires_at)
  VALUES (?, ?, ?, ?)
`);

const findSessionStatement = database.prepare(`
  SELECT
    sessions.id,
    sessions.csrf_token,
    sessions.expires_at,
    users.id AS user_id,
    users.email
  FROM sessions
  JOIN users ON users.id = sessions.user_id
  WHERE sessions.token_hash = ?
`);

const deleteSessionStatement = database.prepare(`
  DELETE FROM sessions
  WHERE token_hash = ?
`);

const deleteExpiredSessionsStatement = database.prepare(`
  DELETE FROM sessions
  WHERE expires_at <= ?
`);

const listUserQrCodesStatement = database.prepare(`
  SELECT id, slug, destination_url, created_at, expires_at, scan_count
  FROM qrcodes
  WHERE user_id = ?
  ORDER BY created_at DESC, id DESC
`);

const findOwnedQrCodeStatement = database.prepare(`
  SELECT id, slug, destination_url, created_at, expires_at, scan_count
  FROM qrcodes
  WHERE id = ? AND user_id = ?
`);

const createQrCodeStatement = database.prepare(`
  INSERT INTO qrcodes (user_id, slug, destination_url, expires_at)
  VALUES (?, ?, ?, ?)
`);

const updateQrCodeStatement = database.prepare(`
  UPDATE qrcodes
  SET slug = ?, destination_url = ?, expires_at = ?
  WHERE id = ? AND user_id = ?
`);

const deleteQrCodeStatement = database.prepare(`
  DELETE FROM qrcodes
  WHERE id = ? AND user_id = ?
`);

const userAnalyticsSummaryStatement = database.prepare(`
  SELECT
    COUNT(*) AS qr_count,
    COALESCE(SUM(scan_count), 0) AS total_scans,
    COALESCE(SUM(CASE WHEN expires_at IS NULL OR expires_at > ? THEN 1 ELSE 0 END), 0) AS active_qr_count
  FROM qrcodes
  WHERE user_id = ?
`);

const recentScanCountStatement = database.prepare(`
  SELECT COUNT(*) AS count
  FROM scan_events
  JOIN qrcodes ON qrcodes.id = scan_events.qrcode_id
  WHERE qrcodes.user_id = ? AND scan_events.scanned_at >= ?
`);

const dailyScansStatement = database.prepare(`
  SELECT substr(scan_events.scanned_at, 1, 10) AS day, COUNT(*) AS scans
  FROM scan_events
  JOIN qrcodes ON qrcodes.id = scan_events.qrcode_id
  WHERE qrcodes.user_id = ? AND scan_events.scanned_at >= ?
  GROUP BY day
  ORDER BY day
`);

const topQrCodesStatement = database.prepare(`
  SELECT id, slug, scan_count
  FROM qrcodes
  WHERE user_id = ?
  ORDER BY scan_count DESC, created_at DESC
  LIMIT 5
`);

const recentScanHistoryStatement = database.prepare(`
  SELECT
    scan_events.id,
    scan_events.scanned_at,
    scan_events.referrer,
    scan_events.user_agent,
    qrcodes.slug
  FROM scan_events
  JOIN qrcodes ON qrcodes.id = scan_events.qrcode_id
  WHERE qrcodes.user_id = ?
  ORDER BY scan_events.scanned_at DESC, scan_events.id DESC
  LIMIT 30
`);

function resolveQrCode(slug, scan = {}) {
  const qrCode = findQrCode.get(slug);

  if (!qrCode) {
    return null;
  }

  const expiresAt = qrCode.expires_at ? Date.parse(qrCode.expires_at) : null;
  const expired = expiresAt !== null && (!Number.isFinite(expiresAt) || expiresAt <= Date.now());

  if (expired) {
    return { expired: true };
  }

  database.exec("BEGIN IMMEDIATE");
  try {
    incrementScanCount.run(qrCode.id);
    createScanEvent.run(
      qrCode.id,
      scan.scannedAt || new Date().toISOString(),
      scan.referrer || null,
      scan.userAgent || null,
    );
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }

  return {
    expired: false,
    destinationUrl: qrCode.destination_url,
  };
}

function findUser(email) {
  return findUserByEmail.get(email);
}

function createUser(email, passwordHash) {
  const result = createUserStatement.run(email, passwordHash);
  return Number(result.lastInsertRowid);
}

function createSession(userId, tokenHash, csrfToken, expiresAt) {
  createSessionStatement.run(userId, tokenHash, csrfToken, expiresAt);
}

function findSession(tokenHash) {
  return findSessionStatement.get(tokenHash);
}

function deleteSession(tokenHash) {
  deleteSessionStatement.run(tokenHash);
}

function deleteExpiredSessions(now) {
  deleteExpiredSessionsStatement.run(now);
}

function listUserQrCodes(userId) {
  return listUserQrCodesStatement.all(userId);
}

function findOwnedQrCode(id, userId) {
  return findOwnedQrCodeStatement.get(id, userId);
}

function createQrCode(userId, slug, destinationUrl, expiresAt) {
  const result = createQrCodeStatement.run(userId, slug, destinationUrl, expiresAt);
  return Number(result.lastInsertRowid);
}

function updateQrCode(id, userId, slug, destinationUrl, expiresAt) {
  return updateQrCodeStatement.run(slug, destinationUrl, expiresAt, id, userId).changes > 0;
}

function deleteQrCode(id, userId) {
  return deleteQrCodeStatement.run(id, userId).changes > 0;
}

function toIsoDay(date) {
  return date.toISOString().slice(0, 10);
}

function getUserAnalytics(userId) {
  const now = new Date();
  const dayStart = new Date(now);
  dayStart.setUTCHours(0, 0, 0, 0);
  const sevenDaysAgo = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000);
  sevenDaysAgo.setUTCHours(0, 0, 0, 0);
  const thirtyDaysAgo = new Date(now.getTime() - 29 * 24 * 60 * 60 * 1000);
  thirtyDaysAgo.setUTCHours(0, 0, 0, 0);
  const fourteenDaysAgo = new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000);
  fourteenDaysAgo.setUTCHours(0, 0, 0, 0);

  const summary = userAnalyticsSummaryStatement.get(now.toISOString(), userId);
  const todayScans = recentScanCountStatement.get(userId, dayStart.toISOString()).count;
  const sevenDayScans = recentScanCountStatement.get(userId, sevenDaysAgo.toISOString()).count;
  const thirtyDayScans = recentScanCountStatement.get(userId, thirtyDaysAgo.toISOString()).count;
  const dailyRows = dailyScansStatement.all(userId, fourteenDaysAgo.toISOString());
  const dailyMap = new Map(dailyRows.map((row) => [row.day, row.scans]));
  const daily = [];

  for (let offset = 13; offset >= 0; offset -= 1) {
    const date = new Date(now.getTime() - offset * 24 * 60 * 60 * 1000);
    const day = toIsoDay(date);
    daily.push({ day, scans: dailyMap.get(day) || 0 });
  }

  return {
    summary: {
      qrCount: summary.qr_count,
      activeQrCount: summary.active_qr_count,
      totalScans: summary.total_scans,
      todayScans,
      sevenDayScans,
      thirtyDayScans,
    },
    daily,
    topQrCodes: topQrCodesStatement.all(userId),
    recentScans: recentScanHistoryStatement.all(userId),
  };
}

module.exports = {
  createQrCode,
  createSession,
  createUser,
  database,
  databasePath,
  deleteExpiredSessions,
  deleteQrCode,
  deleteSession,
  findOwnedQrCode,
  findSession,
  findUser,
  getUserAnalytics,
  listUserQrCodes,
  resolveQrCode,
  updateQrCode,
};
