function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function layout({ title, description, body, user = null }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-0697JNKPXY"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());

    gtag('config', 'G-0697JNKPXY');
  </script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#0b0d0c">
  <link rel="stylesheet" href="/account.css">
</head>
<body>
  <header class="account-header">
    <a class="account-brand" href="/">Get<span>QR</span>ly</a>
    <nav>
      ${user ? `<a href="/dashboard">Dashboard</a>` : `<a href="/login">Login</a><a href="/register">Register</a>`}
    </nav>
  </header>
  ${body}
  ${user ? `<script src="/dashboard.js"></script>` : ""}
</body>
</html>`;
}

function renderAuthPage({ mode, error = "", values = {} }) {
  const register = mode === "register";
  const heading = register ? "Create your account" : "Welcome back";
  const button = register ? "Register" : "Login";
  const alternate = register
    ? `Already have an account? <a href="/login">Log in</a>.`
    : `New to GetQRly? <a href="/register">Create an account</a>.`;

  return layout({
    title: `${heading} | GetQRly`,
    description: `${button} to manage dynamic GetQRly QR codes.`,
    body: `
      <main class="auth-shell">
        <section class="auth-card">
          <span class="kicker">DYNAMIC QR CODES</span>
          <h1>${heading}</h1>
          <p>Manage destinations, expiration dates, and scan counts from one simple dashboard.</p>
          ${error ? `<div class="form-message error" role="alert">${escapeHtml(error)}</div>` : ""}
          <form method="post" action="/${mode}">
            <label for="email">Email address</label>
            <input id="email" name="email" type="email" autocomplete="email" value="${escapeHtml(values.email)}" required>
            <label for="password">Password</label>
            <input id="password" name="password" type="password" autocomplete="${register ? "new-password" : "current-password"}" minlength="8" required>
            ${register ? `
              <label for="confirm-password">Confirm password</label>
              <input id="confirm-password" name="confirmPassword" type="password" autocomplete="new-password" minlength="8" required>
            ` : ""}
            <button class="primary-button" type="submit">${button}</button>
          </form>
          <p class="auth-switch">${alternate}</p>
        </section>
      </main>
    `,
  });
}

function formatDate(value) {
  if (!value) return "Never";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString("en", { dateStyle: "medium", timeStyle: "short" });
}

function toDateTimeLocal(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function formatDay(value) {
  const date = new Date(`${value}T00:00:00Z`);
  return date.toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" });
}

function describeDevice(userAgent = "") {
  if (!userAgent) return "Unknown device";
  if (/bot|crawler|spider|slurp/i.test(userAgent)) return "Bot";
  if (/ipad|tablet/i.test(userAgent)) return "Tablet";
  if (/mobile|iphone|android/i.test(userAgent)) return "Mobile";
  return "Desktop";
}

function describeReferrer(value = "") {
  if (!value) return "Direct";
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return "Other";
  }
}

function renderAnalytics(analytics) {
  const maxDaily = Math.max(1, ...analytics.daily.map((item) => item.scans));
  const maxTop = Math.max(1, ...analytics.topQrCodes.map((item) => item.scan_count));
  const dailyBars = analytics.daily.map((item) => `
    <div class="daily-bar-item" title="${escapeHtml(formatDay(item.day))}: ${item.scans} scans">
      <strong>${item.scans || ""}</strong>
      <div class="daily-bar-track"><i style="height:${Math.max(item.scans ? 8 : 2, (item.scans / maxDaily) * 100)}%"></i></div>
      <span>${escapeHtml(formatDay(item.day))}</span>
    </div>
  `).join("");
  const topBars = analytics.topQrCodes.length
    ? analytics.topQrCodes.map((item) => `
      <div class="top-qr-row">
        <div><strong>${escapeHtml(item.slug)}</strong><span>${item.scan_count} scans</span></div>
        <div class="top-qr-track"><i style="width:${(item.scan_count / maxTop) * 100}%"></i></div>
      </div>
    `).join("")
    : `<p class="analytics-empty">Create and scan a dynamic QR code to see rankings.</p>`;
  const historyRows = analytics.recentScans.length
    ? analytics.recentScans.map((scan) => `
      <tr>
        <td data-label="QR code"><strong>${escapeHtml(scan.slug)}</strong></td>
        <td data-label="Scanned">${escapeHtml(formatDate(scan.scanned_at))}</td>
        <td data-label="Source">${escapeHtml(describeReferrer(scan.referrer))}</td>
        <td data-label="Device">${escapeHtml(describeDevice(scan.user_agent))}</td>
      </tr>
    `).join("")
    : `<tr><td class="empty-state" colspan="4">No scan events recorded yet.</td></tr>`;

  return `
    <section class="analytics-section">
      <div class="analytics-heading">
        <div><span class="kicker">ANALYTICS</span><h2>Scan performance</h2><p>History is recorded from successful, non-expired redirects.</p></div>
        <span>Last updated ${escapeHtml(formatDate(new Date().toISOString()))}</span>
      </div>
      <div class="metric-grid">
        <article class="metric-card"><span>Total scans</span><strong>${analytics.summary.totalScans}</strong><small>All-time counter</small></article>
        <article class="metric-card"><span>Today</span><strong>${analytics.summary.todayScans}</strong><small>Recorded events</small></article>
        <article class="metric-card"><span>Last 7 days</span><strong>${analytics.summary.sevenDayScans}</strong><small>Recorded events</small></article>
        <article class="metric-card"><span>Active QR codes</span><strong>${analytics.summary.activeQrCount}</strong><small>${analytics.summary.qrCount} total codes</small></article>
      </div>
      <div class="analytics-grid">
        <article class="chart-card">
          <div class="chart-heading"><div><span class="kicker">TREND</span><h3>Scans over 14 days</h3></div><strong>${analytics.summary.thirtyDayScans}<small> last 30 days</small></strong></div>
          <div class="daily-chart" role="img" aria-label="Daily scans over the last 14 days">${dailyBars}</div>
        </article>
        <article class="chart-card">
          <div class="chart-heading"><div><span class="kicker">TOP CODES</span><h3>Most scanned QR codes</h3></div></div>
          <div class="top-qr-chart">${topBars}</div>
        </article>
      </div>
      <article class="history-card">
        <div class="chart-heading"><div><span class="kicker">SCAN HISTORY</span><h3>Recent activity</h3></div><span>Latest 30 scans</span></div>
        <div class="history-scroll">
          <table class="history-table">
            <thead><tr><th>QR code</th><th>Scanned</th><th>Source</th><th>Device</th></tr></thead>
            <tbody>${historyRows}</tbody>
          </table>
        </div>
      </article>
    </section>
  `;
}

function renderDashboard({ user, csrfToken, qrCodes, analytics, error = "", success = "" }) {
  const rows = qrCodes.length
    ? qrCodes.map((qrCode) => {
      const shortUrl = `https://getqrly.com/q/${encodeURIComponent(qrCode.slug)}`;
      const pngUrl = `/dashboard/qrcodes/${qrCode.id}/qr.png`;
      const svgUrl = `/dashboard/qrcodes/${qrCode.id}/qr.svg`;

      return `
      <tr>
        <td class="preview-cell" data-label="QR Preview">
          <button
            class="qr-thumbnail preview-qr-button"
            type="button"
            data-qr-url="${escapeHtml(shortUrl)}"
            data-qr-image="${pngUrl}"
            data-qr-svg="${svgUrl}"
            data-qr-slug="${escapeHtml(qrCode.slug)}"
            aria-label="View QR code for ${escapeHtml(qrCode.slug)}"
          >
            <img src="${pngUrl}" alt="QR preview for ${escapeHtml(qrCode.slug)}" loading="lazy">
          </button>
        </td>
        <td class="dynamic-url-cell" data-label="Dynamic URL">
          <a class="qr-link" href="${escapeHtml(shortUrl)}" target="_blank" rel="noopener">${escapeHtml(shortUrl)}</a>
          <button class="small-button copy-qr-url" type="button" data-qr-url="${escapeHtml(shortUrl)}">Copy</button>
        </td>
        <td data-label="Destination"><a class="destination" href="${escapeHtml(qrCode.destination_url)}" target="_blank" rel="noopener">${escapeHtml(qrCode.destination_url)}</a></td>
        <td data-label="Scans"><strong class="scan-count">${qrCode.scan_count}</strong></td>
        <td data-label="Expires">${escapeHtml(formatDate(qrCode.expires_at))}</td>
        <td class="row-actions" data-label="Actions">
          <button
            class="small-button preview-qr-button"
            type="button"
            data-qr-url="${escapeHtml(shortUrl)}"
            data-qr-image="${pngUrl}"
            data-qr-svg="${svgUrl}"
            data-qr-slug="${escapeHtml(qrCode.slug)}"
          >View QR</button>
          <a class="small-button" href="${pngUrl}?download=1">Download PNG</a>
          <a class="small-button" href="${svgUrl}?download=1">Download SVG</a>
          <button class="small-button copy-qr-url" type="button" data-qr-url="${escapeHtml(shortUrl)}">Copy Link</button>
          <a class="small-button" href="/dashboard/qrcodes/${qrCode.id}/edit">Edit</a>
          <form method="post" action="/dashboard/qrcodes/${qrCode.id}/delete">
            <input type="hidden" name="_csrf" value="${escapeHtml(csrfToken)}">
            <button class="small-button danger" type="submit">Delete</button>
          </form>
        </td>
      </tr>
    `;
    }).join("")
    : `<tr><td class="empty-state" colspan="6">No dynamic QR codes yet. Create your first one above.</td></tr>`;

  return layout({
    title: "Dynamic QR Dashboard | GetQRly",
    description: "Manage your GetQRly dynamic QR codes.",
    user,
    body: `
      <main class="dashboard-shell">
        <div class="dashboard-top">
          <div>
            <span class="kicker">YOUR WORKSPACE</span>
            <h1>Dynamic QR codes</h1>
            <p>Logged in as ${escapeHtml(user.email)}</p>
          </div>
          <form method="post" action="/logout">
            <input type="hidden" name="_csrf" value="${escapeHtml(csrfToken)}">
            <button class="secondary-button" type="submit">Logout</button>
          </form>
        </div>
        ${error ? `<div class="form-message error" role="alert">${escapeHtml(error)}</div>` : ""}
        ${success ? `<div class="form-message success" role="status">${escapeHtml(success)}</div>` : ""}
        ${renderAnalytics(analytics)}
        <section class="create-card">
          <div>
            <span class="kicker">NEW DYNAMIC CODE</span>
            <h2>Create a QR redirect</h2>
            <p>The destination can be changed later without changing the printed QR URL.</p>
          </div>
          <form class="qr-form" method="post" action="/dashboard/qrcodes">
            <input type="hidden" name="_csrf" value="${escapeHtml(csrfToken)}">
            <div>
              <label for="slug">Slug</label>
              <div class="slug-input"><span>/q/</span><input id="slug" name="slug" type="text" pattern="[a-z0-9][a-z0-9-]{2,63}" placeholder="summer-menu" required></div>
              <small>3-64 lowercase letters, numbers, or hyphens.</small>
            </div>
            <div>
              <label for="destination-url">Destination URL</label>
              <input id="destination-url" name="destinationUrl" type="url" placeholder="https://example.com" required>
            </div>
            <div>
              <label for="expires-at">Expiration date <span>(optional)</span></label>
              <input id="expires-at" name="expiresAt" type="datetime-local">
            </div>
            <button class="primary-button" type="submit">Create dynamic QR</button>
          </form>
        </section>
        <section class="table-card">
          <div class="table-heading">
            <div><span class="kicker">OVERVIEW</span><h2>Your QR codes</h2></div>
            <span>${qrCodes.length} total</span>
          </div>
          <div class="table-scroll">
            <table>
              <thead><tr><th>QR Preview</th><th>Dynamic URL</th><th>Destination</th><th>Scans</th><th>Expires</th><th>Actions</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </section>
      </main>
      <div class="qr-modal" id="qr-preview-modal" hidden>
        <div class="qr-modal-backdrop" data-close-modal></div>
        <section class="qr-modal-card" role="dialog" aria-modal="true" aria-labelledby="qr-modal-title">
          <button class="modal-close" type="button" data-close-modal aria-label="Close QR preview">&times;</button>
          <span class="kicker">QR PREVIEW</span>
          <h2 id="qr-modal-title">Dynamic QR code</h2>
          <div class="modal-qr-frame"><img id="qr-modal-image" src="" alt=""></div>
          <code id="qr-modal-url"></code>
          <p class="copy-status" id="copy-status" aria-live="polite"></p>
          <div class="modal-actions">
            <a class="primary-button" id="modal-download-qr" href="">Download PNG</a>
            <a class="secondary-button" id="modal-download-svg" href="">Download SVG</a>
            <button class="secondary-button" id="modal-copy-url" type="button">Copy Link</button>
            <button class="secondary-button" type="button" data-close-modal>Close</button>
          </div>
        </section>
      </div>
    `,
  });
}

function renderEditPage({ user, csrfToken, qrCode, error = "" }) {
  return layout({
    title: `Edit ${qrCode.slug} | GetQRly`,
    description: "Edit a GetQRly dynamic QR code.",
    user,
    body: `
      <main class="edit-shell">
        <a class="back-link" href="/dashboard">&larr; Back to dashboard</a>
        <section class="edit-card">
          <span class="kicker">EDIT DYNAMIC CODE</span>
          <h1>Edit ${escapeHtml(qrCode.slug)}</h1>
          <p>The short URL will redirect to the destination below.</p>
          ${error ? `<div class="form-message error" role="alert">${escapeHtml(error)}</div>` : ""}
          <form class="qr-form single" method="post" action="/dashboard/qrcodes/${qrCode.id}/edit">
            <input type="hidden" name="_csrf" value="${escapeHtml(csrfToken)}">
            <div>
              <label for="slug">Slug</label>
              <div class="slug-input"><span>/q/</span><input id="slug" name="slug" type="text" pattern="[a-z0-9][a-z0-9-]{2,63}" value="${escapeHtml(qrCode.slug)}" required></div>
            </div>
            <div>
              <label for="destination-url">Destination URL</label>
              <input id="destination-url" name="destinationUrl" type="url" value="${escapeHtml(qrCode.destination_url)}" required>
            </div>
            <div>
              <label for="expires-at">Expiration date <span>(optional)</span></label>
              <input id="expires-at" name="expiresAt" type="datetime-local" value="${escapeHtml(toDateTimeLocal(qrCode.expires_at))}">
            </div>
            <div class="edit-stats"><span>Created ${escapeHtml(formatDate(qrCode.created_at))}</span><strong>${qrCode.scan_count} scans</strong></div>
            <button class="primary-button" type="submit">Save changes</button>
          </form>
        </section>
      </main>
    `,
  });
}

module.exports = {
  renderAuthPage,
  renderDashboard,
  renderEditPage,
};
