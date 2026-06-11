const express = require("express");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

try {
  process.loadEnvFile(path.join(__dirname, ".env"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const QRCode = require("qrcode");
const { injectGoogleAnalytics } = require("./analytics");
const { articles, renderArticlePage, renderArticlesIndex } = require("./articles");
const { seoPages, renderSeoPage } = require("./seo-pages");
const { infoPages, renderInfoPage } = require("./info-pages");
const {
  createQrCode,
  createSession,
  createUser,
  countUserQrCodes,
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
} = require("./database");
const { listAvailablePlans } = require("./billing-service");
const { canCreateDynamicQr, getEffectiveSubscription } = require("./plans");
const {
  renderAuthPage,
  renderBillingPage,
  renderDashboard,
  renderEditPage,
  renderQrAnalyticsPage,
} = require("./auth-pages");

const app = express();
const port = process.env.PORT || 3000;
const sessionCookieName = "getqrly_session";
const sessionDurationMs = 30 * 24 * 60 * 60 * 1000;
const homepageHtml = fs.readFileSync(path.join(__dirname, "public", "index.html"), "utf8");

app.use(express.urlencoded({ extended: false, limit: "20kb" }));

app.use((req, res, next) => {
  const send = res.send.bind(res);
  res.send = (body) => {
    const contentType = String(res.getHeader("content-type") || "");
    const isHtml = contentType.includes("text/html")
      || (typeof body === "string" && /<!doctype html|<html[\s>]/i.test(body));
    return send(isHtml ? injectGoogleAnalytics(body) : body);
  };
  next();
});

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function parseCookies(header = "") {
  return Object.fromEntries(
    header.split(";").flatMap((part) => {
      const separator = part.indexOf("=");
      if (separator < 0) return [];
      const key = part.slice(0, separator).trim();
      const value = part.slice(separator + 1).trim();
      if (!key) return [];
      try {
        return [[key, decodeURIComponent(value)]];
      } catch {
        return [];
      }
    }),
  );
}

function setSessionCookie(res, token) {
  res.cookie(sessionCookieName, token, {
    httpOnly: true,
    maxAge: sessionDurationMs,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
}

function clearSessionCookie(res) {
  res.clearCookie(sessionCookieName, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
}

function startSession(res, userId) {
  const token = crypto.randomBytes(32).toString("base64url");
  const csrfToken = crypto.randomBytes(24).toString("base64url");
  const expiresAt = new Date(Date.now() + sessionDurationMs).toISOString();
  createSession(userId, hashToken(token), csrfToken, expiresAt);
  setSessionCookie(res, token);
}

app.use((req, res, next) => {
  const token = parseCookies(req.headers.cookie)[sessionCookieName];

  if (!token) {
    return next();
  }

  deleteExpiredSessions(new Date().toISOString());
  const session = findSession(hashToken(token));

  if (!session || Date.parse(session.expires_at) <= Date.now()) {
    clearSessionCookie(res);
    return next();
  }

  req.sessionTokenHash = hashToken(token);
  req.user = {
    id: session.user_id,
    email: session.email,
    plan: session.plan,
    plan_expiry: session.plan_expiry,
    max_dynamic_qr: session.max_dynamic_qr,
  };
  req.csrfToken = session.csrf_token;
  return next();
});

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.redirect(303, "/login");
  }
  return next();
}

function requireCsrf(req, res, next) {
  const submitted = Buffer.from(String(req.body._csrf || ""));
  const expected = Buffer.from(String(req.csrfToken || ""));

  if (submitted.length === 0 || submitted.length !== expected.length || !crypto.timingSafeEqual(submitted, expected)) {
    return res.status(403).type("text/plain").send("Invalid request token.");
  }

  return next();
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function normalizeSlug(value) {
  return String(value || "").trim().toLowerCase();
}

function validateQrInput(body) {
  const slug = normalizeSlug(body.slug);
  const destinationUrl = String(body.destinationUrl || "").trim();
  const expiresInput = String(body.expiresAt || "").trim();

  if (!/^[a-z0-9][a-z0-9-]{2,63}$/.test(slug)) {
    return { error: "Slug must be 3-64 lowercase letters, numbers, or hyphens." };
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(destinationUrl);
  } catch {
    return { error: "Enter a valid destination URL." };
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return { error: "Destination URL must use HTTP or HTTPS." };
  }

  let expiresAt = null;
  if (expiresInput) {
    const parsedExpiration = new Date(expiresInput);
    if (Number.isNaN(parsedExpiration.getTime())) {
      return { error: "Enter a valid expiration date." };
    }
    expiresAt = parsedExpiration.toISOString();
  }

  return { slug, destinationUrl: parsedUrl.toString(), expiresAt };
}

function isUniqueConstraint(error) {
  return String(error?.code || "").startsWith("ERR_SQLITE_CONSTRAINT")
    || String(error?.message || "").includes("UNIQUE constraint failed");
}

function getDashboardData(req, additions = {}) {
  const qrCodes = listUserQrCodes(req.user.id);
  const subscription = getEffectiveSubscription(req.user);

  return {
    user: req.user,
    csrfToken: req.csrfToken,
    qrCodes,
    analytics: getUserAnalytics(req.user.id),
    subscription,
    canCreateQr: canCreateDynamicQr(subscription, qrCodes.length),
    ...additions,
  };
}

app.get("/register", (req, res) => {
  if (req.user) return res.redirect(303, "/dashboard");
  return res.send(renderAuthPage({ mode: "register" }));
});

app.post("/register", async (req, res) => {
  if (req.user) return res.redirect(303, "/dashboard");

  const email = normalizeEmail(req.body.email);
  const password = String(req.body.password || "");
  const confirmPassword = String(req.body.confirmPassword || "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).send(renderAuthPage({ mode: "register", error: "Enter a valid email address.", values: { email } }));
  }
  if (password.length < 8) {
    return res.status(400).send(renderAuthPage({ mode: "register", error: "Password must be at least 8 characters.", values: { email } }));
  }
  if (Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).send(renderAuthPage({ mode: "register", error: "Password must be 72 bytes or fewer.", values: { email } }));
  }
  if (password !== confirmPassword) {
    return res.status(400).send(renderAuthPage({ mode: "register", error: "Passwords do not match.", values: { email } }));
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const userId = createUser(email, passwordHash);
    startSession(res, userId);
    return res.redirect(303, "/dashboard?welcome=1");
  } catch (error) {
    if (isUniqueConstraint(error)) {
      return res.status(409).send(renderAuthPage({ mode: "register", error: "An account with this email already exists.", values: { email } }));
    }
    throw error;
  }
});

app.get("/login", (req, res) => {
  if (req.user) return res.redirect(303, "/dashboard");
  return res.send(renderAuthPage({ mode: "login" }));
});

app.post("/login", async (req, res) => {
  if (req.user) return res.redirect(303, "/dashboard");

  const email = normalizeEmail(req.body.email);
  const password = String(req.body.password || "");
  const user = findUser(email);
  const validPassword = user?.password_hash && Buffer.byteLength(password, "utf8") <= 72
    ? await bcrypt.compare(password, user.password_hash)
    : false;

  if (!user || !validPassword) {
    return res.status(401).send(renderAuthPage({ mode: "login", error: "Email or password is incorrect.", values: { email } }));
  }

  startSession(res, user.id);
  return res.redirect(303, "/dashboard");
});

app.post("/logout", requireAuth, requireCsrf, (req, res) => {
  deleteSession(req.sessionTokenHash);
  clearSessionCookie(res);
  return res.redirect(303, "/login");
});

app.get("/dashboard", requireAuth, (req, res) => {
  const success = req.query.welcome === "1"
    ? "Account created. You can now create your first dynamic QR code."
    : req.query.created === "1"
      ? "Dynamic QR code created."
      : req.query.updated === "1"
        ? "QR code updated."
        : req.query.deleted === "1"
          ? "QR code deleted."
          : "";

  return res.send(renderDashboard(getDashboardData(req, { success })));
});

app.get("/billing", requireAuth, (req, res) => {
  return res.send(renderBillingPage({
    user: req.user,
    subscription: getEffectiveSubscription(req.user),
    plans: listAvailablePlans(),
  }));
});

app.post("/dashboard/qrcodes", requireAuth, requireCsrf, (req, res) => {
  const subscription = getEffectiveSubscription(req.user);
  const currentCount = countUserQrCodes(req.user.id);

  if (!canCreateDynamicQr(subscription, currentCount)) {
    const limit = subscription.maxDynamicQr;
    return res.status(403).send(renderDashboard(getDashboardData(req, {
      error: `Your ${subscription.name} plan allows ${limit} dynamic QR codes. Upgrade to create more.`,
    })));
  }

  const input = validateQrInput(req.body);
  if (input.error) {
    return res.status(400).send(renderDashboard(getDashboardData(req, { error: input.error })));
  }

  try {
    createQrCode(req.user.id, input.slug, input.destinationUrl, input.expiresAt);
    return res.redirect(303, "/dashboard?created=1");
  } catch (error) {
    if (isUniqueConstraint(error)) {
      return res.status(409).send(renderDashboard(getDashboardData(req, {
        error: "That slug is already in use. Choose another one.",
      })));
    }
    throw error;
  }
});

app.get("/dashboard/qrcodes/:id/edit", requireAuth, (req, res) => {
  const qrCode = findOwnedQrCode(Number(req.params.id), req.user.id);
  if (!qrCode) return res.status(404).type("text/plain").send("QR code not found.");
  return res.send(renderEditPage({ user: req.user, csrfToken: req.csrfToken, qrCode }));
});

app.get("/dashboard/qrcodes/:id/analytics", requireAuth, (req, res) => {
  const analytics = getQrAnalytics(Number(req.params.id), req.user.id);
  if (!analytics) return res.status(404).type("text/plain").send("QR code not found.");

  return res.send(renderQrAnalyticsPage({
    user: req.user,
    analytics,
    subscription: getEffectiveSubscription(req.user),
  }));
});

app.post("/dashboard/qrcodes/:id/edit", requireAuth, requireCsrf, (req, res) => {
  const id = Number(req.params.id);
  const qrCode = findOwnedQrCode(id, req.user.id);
  if (!qrCode) return res.status(404).type("text/plain").send("QR code not found.");

  const input = validateQrInput(req.body);
  if (input.error) {
    return res.status(400).send(renderEditPage({ user: req.user, csrfToken: req.csrfToken, qrCode, error: input.error }));
  }

  try {
    updateQrCode(id, req.user.id, input.slug, input.destinationUrl, input.expiresAt);
    return res.redirect(303, "/dashboard?updated=1");
  } catch (error) {
    if (isUniqueConstraint(error)) {
      return res.status(409).send(renderEditPage({
        user: req.user,
        csrfToken: req.csrfToken,
        qrCode: {
          ...qrCode,
          slug: input.slug,
          destination_url: input.destinationUrl,
          expires_at: input.expiresAt,
        },
        error: "That slug is already in use. Choose another one.",
      }));
    }
    throw error;
  }
});

app.post("/dashboard/qrcodes/:id/delete", requireAuth, requireCsrf, (req, res) => {
  const deleted = deleteQrCode(Number(req.params.id), req.user.id);
  if (!deleted) return res.status(404).type("text/plain").send("QR code not found.");
  return res.redirect(303, "/dashboard?deleted=1");
});

function getPublicQrUrl(slug) {
  return `https://getqrly.com/q/${encodeURIComponent(slug)}`;
}

app.get("/dashboard/qrcodes/:id/qr.png", requireAuth, async (req, res) => {
  const qrCode = findOwnedQrCode(Number(req.params.id), req.user.id);
  if (!qrCode) return res.status(404).type("text/plain").send("QR code not found.");

  const image = await QRCode.toBuffer(getPublicQrUrl(qrCode.slug), {
    type: "png",
    width: 720,
    margin: 4,
    errorCorrectionLevel: "H",
    color: { dark: "#0b0d0c", light: "#ffffff" },
  });

  if (req.query.download === "1") {
    res.attachment(`getqrly-${qrCode.slug}.png`);
  }
  res.type("png");
  return res.send(image);
});

app.get("/dashboard/qrcodes/:id/qr.svg", requireAuth, async (req, res) => {
  const qrCode = findOwnedQrCode(Number(req.params.id), req.user.id);
  if (!qrCode) return res.status(404).type("text/plain").send("QR code not found.");

  const image = await QRCode.toString(getPublicQrUrl(qrCode.slug), {
    type: "svg",
    margin: 4,
    errorCorrectionLevel: "H",
    color: { dark: "#0b0d0c", light: "#ffffff" },
  });

  if (req.query.download === "1") {
    res.attachment(`getqrly-${qrCode.slug}.svg`);
  }
  res.type("svg");
  return res.send(image);
});

app.get("/guides", (req, res) => {
  res.type("html").send(renderArticlesIndex());
});

Object.entries(articles).forEach(([slug, article]) => {
  app.get(`/guides/${slug}`, (req, res) => {
    res.type("html").send(renderArticlePage(article));
  });
});

Object.entries(seoPages).forEach(([slug, page]) => {
  app.get(`/${slug}`, (req, res) => {
    res.type("html").send(renderSeoPage(slug, page));
  });
});

Object.entries(infoPages).forEach(([slug, page]) => {
  app.get(`/${slug}`, (req, res) => {
    res.type("html").send(renderInfoPage(slug, page));
  });
});

app.get("/q/:slug", (req, res) => {
  const qrCode = resolveQrCode(req.params.slug, {
    scannedAt: new Date().toISOString(),
    ipAddress: String(req.ip || req.socket.remoteAddress || "").slice(0, 64),
    referrer: String(req.get("referer") || "").slice(0, 1000),
    userAgent: String(req.get("user-agent") || "").slice(0, 1000),
  });

  if (!qrCode) {
    return res.status(404).type("text/plain").send("QR code not found.");
  }

  if (qrCode.expired) {
    return res.status(410).type("text/plain").send("This QR code has expired.");
  }

  return res.redirect(302, qrCode.destinationUrl);
});

app.get("/", (req, res) => {
  res.type("html").send(homepageHtml);
});

app.use(express.static(path.join(__dirname, "public")));

app.listen(port, () => {
  console.log(`GetQRly is running at http://localhost:${port}`);
});
