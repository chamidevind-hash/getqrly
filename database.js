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

  CREATE TABLE IF NOT EXISTS qr_scans (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    qrcode_id INTEGER NOT NULL,
    scanned_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ip_address TEXT,
    user_agent TEXT,
    referrer TEXT,
    FOREIGN KEY (qrcode_id) REFERENCES qrcodes(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_qr_scans_qrcode_id ON qr_scans(qrcode_id);
  CREATE INDEX IF NOT EXISTS idx_qr_scans_scanned_at ON qr_scans(scanned_at);

  INSERT OR IGNORE INTO qr_scans (id, qrcode_id, scanned_at, user_agent, referrer)
  SELECT id, qrcode_id, scanned_at, user_agent, referrer
  FROM scan_events;
`);

const userColumns = database.prepare("PRAGMA table_info(users)").all();
if (!userColumns.some((column) => column.name === "password_hash")) {
  database.exec("ALTER TABLE users ADD COLUMN password_hash TEXT");
}
if (!userColumns.some((column) => column.name === "plan")) {
  database.exec("ALTER TABLE users ADD COLUMN plan TEXT NOT NULL DEFAULT 'free'");
}
if (!userColumns.some((column) => column.name === "plan_expiry")) {
  database.exec("ALTER TABLE users ADD COLUMN plan_expiry TEXT");
}
if (!userColumns.some((column) => column.name === "max_dynamic_qr")) {
  database.exec("ALTER TABLE users ADD COLUMN max_dynamic_qr INTEGER NOT NULL DEFAULT 3");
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
  INSERT INTO qr_scans (qrcode_id, scanned_at, ip_address, user_agent, referrer)
  VALUES (?, ?, ?, ?, ?)
`);

const findUserByEmail = database.prepare(`
  SELECT id, email, password_hash, created_at, plan, plan_expiry, max_dynamic_qr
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
    users.email,
    users.plan,
    users.plan_expiry,
    users.max_dynamic_qr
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
  SELECT
    qrcodes.id,
    qrcodes.slug,
    qrcodes.destination_url,
    qrcodes.created_at,
    qrcodes.expires_at,
    qrcodes.scan_count,
    COUNT(CASE WHEN qr_scans.scanned_at >= ? THEN 1 END) AS today_scans,
    COUNT(CASE WHEN qr_scans.scanned_at >= ? THEN 1 END) AS seven_day_scans,
    COUNT(CASE WHEN qr_scans.scanned_at >= ? THEN 1 END) AS thirty_day_scans,
    MAX(qr_scans.scanned_at) AS last_scan_at
  FROM qrcodes
  LEFT JOIN qr_scans ON qr_scans.qrcode_id = qrcodes.id
  WHERE qrcodes.user_id = ?
  GROUP BY qrcodes.id
  ORDER BY qrcodes.created_at DESC, qrcodes.id DESC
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

const countUserQrCodesStatement = database.prepare(`
  SELECT COUNT(*) AS count
  FROM qrcodes
  WHERE user_id = ?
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
  FROM qr_scans
  JOIN qrcodes ON qrcodes.id = qr_scans.qrcode_id
  WHERE qrcodes.user_id = ? AND qr_scans.scanned_at >= ?
`);

const dailyScansStatement = database.prepare(`
  SELECT substr(qr_scans.scanned_at, 1, 10) AS day, COUNT(*) AS scans
  FROM qr_scans
  JOIN qrcodes ON qrcodes.id = qr_scans.qrcode_id
  WHERE qrcodes.user_id = ? AND qr_scans.scanned_at >= ?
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
    qr_scans.id,
    qr_scans.scanned_at,
    qr_scans.referrer,
    qr_scans.user_agent,
    qrcodes.slug
  FROM qr_scans
  JOIN qrcodes ON qrcodes.id = qr_scans.qrcode_id
  WHERE qrcodes.user_id = ?
  ORDER BY qr_scans.scanned_at DESC, qr_scans.id DESC
  LIMIT 30
`);

const qrAnalyticsSummaryStatement = database.prepare(`
  SELECT
    qrcodes.id,
    qrcodes.slug,
    qrcodes.destination_url,
    qrcodes.created_at,
    qrcodes.expires_at,
    qrcodes.scan_count AS total_scans,
    COUNT(CASE WHEN qr_scans.scanned_at >= ? THEN 1 END) AS today_scans,
    COUNT(CASE WHEN qr_scans.scanned_at >= ? THEN 1 END) AS seven_day_scans,
    COUNT(CASE WHEN qr_scans.scanned_at >= ? THEN 1 END) AS thirty_day_scans,
    MAX(qr_scans.scanned_at) AS last_scan_at
  FROM qrcodes
  LEFT JOIN qr_scans ON qr_scans.qrcode_id = qrcodes.id
  WHERE qrcodes.id = ? AND qrcodes.user_id = ?
  GROUP BY qrcodes.id
`);

const qrDailyScansStatement = database.prepare(`
  SELECT substr(scanned_at, 1, 10) AS day, COUNT(*) AS scans
  FROM qr_scans
  WHERE qrcode_id = ? AND scanned_at >= ?
  GROUP BY day
  ORDER BY day
`);

const qrRecentScansStatement = database.prepare(`
  SELECT id, scanned_at, ip_address, user_agent, referrer
  FROM qr_scans
  WHERE qrcode_id = ?
  ORDER BY scanned_at DESC, id DESC
  LIMIT 20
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
      scan.ipAddress || null,
      scan.userAgent || null,
      scan.referrer || null,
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
  const ranges = getDateRanges();
  return listUserQrCodesStatement.all(
    ranges.dayStart,
    ranges.sevenDaysAgo,
    ranges.thirtyDaysAgo,
    userId,
  );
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

function countUserQrCodes(userId) {
  return countUserQrCodesStatement.get(userId).count;
}

function toIsoDay(date) {
  return date.toISOString().slice(0, 10);
}

function getDateRanges() {
  const now = new Date();
  const dayStart = new Date(now);
  dayStart.setUTCHours(0, 0, 0, 0);
  const sevenDaysAgo = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000);
  sevenDaysAgo.setUTCHours(0, 0, 0, 0);
  const thirtyDaysAgo = new Date(now.getTime() - 29 * 24 * 60 * 60 * 1000);
  thirtyDaysAgo.setUTCHours(0, 0, 0, 0);

  return {
    now,
    dayStart: dayStart.toISOString(),
    sevenDaysAgo: sevenDaysAgo.toISOString(),
    thirtyDaysAgo: thirtyDaysAgo.toISOString(),
  };
}

function getUserAnalytics(userId) {
  const ranges = getDateRanges();
  const now = ranges.now;
  const fourteenDaysAgo = new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000);
  fourteenDaysAgo.setUTCHours(0, 0, 0, 0);

  const summary = userAnalyticsSummaryStatement.get(now.toISOString(), userId);
  const todayScans = recentScanCountStatement.get(userId, ranges.dayStart).count;
  const sevenDayScans = recentScanCountStatement.get(userId, ranges.sevenDaysAgo).count;
  const thirtyDayScans = recentScanCountStatement.get(userId, ranges.thirtyDaysAgo).count;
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

function getQrAnalytics(id, userId) {
  const ranges = getDateRanges();
  const summary = qrAnalyticsSummaryStatement.get(
    ranges.dayStart,
    ranges.sevenDaysAgo,
    ranges.thirtyDaysAgo,
    id,
    userId,
  );

  if (!summary) return null;

  const dailyRows = qrDailyScansStatement.all(id, ranges.sevenDaysAgo);
  const dailyMap = new Map(dailyRows.map((row) => [row.day, row.scans]));
  const daily = [];

  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date(ranges.now.getTime() - offset * 24 * 60 * 60 * 1000);
    const day = toIsoDay(date);
    daily.push({ day, scans: dailyMap.get(day) || 0 });
  }

  return {
    summary,
    daily,
    recentScans: qrRecentScansStatement.all(id),
  };
}

module.exports = {
  createQrCode,
  createSession,
  createUser,
  countUserQrCodes,
  database,
  databasePath,
  deleteExpiredSessions,
  deleteQrCode,
  deleteSession,
  findOwnedQrCode,
  findSession,
  findUser,
  getQrAnalytics,
  getUserAnalytics,
  listUserQrCodes,
  resolveQrCode,
  updateQrCode,
};
