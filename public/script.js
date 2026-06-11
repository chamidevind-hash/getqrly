const fieldTemplates = {
  url: `
    <div>
      <label for="url">Website URL</label>
      <input id="url" name="url" type="url" placeholder="https://example.com" required />
      <p class="field-hint">Enter the full URL, including https://</p>
    </div>
  `,
  whatsapp: `
    <div>
      <label for="whatsapp-phone">WhatsApp number</label>
      <input id="whatsapp-phone" name="phone" type="tel" placeholder="+1 555 123 4567" required />
      <p class="field-hint">Include your country code.</p>
    </div>
    <div>
      <label for="whatsapp-message">Pre-filled message</label>
      <textarea id="whatsapp-message" name="message" placeholder="Hi! I would like to know more."></textarea>
    </div>
  `,
  wifi: `
    <div>
      <label for="wifi-name">Network name (SSID)</label>
      <input id="wifi-name" name="ssid" type="text" placeholder="My WiFi Network" required />
    </div>
    <div class="field-row">
      <div>
        <label for="wifi-password">Password</label>
        <input id="wifi-password" name="password" type="text" placeholder="Network password" />
      </div>
      <div>
        <label for="wifi-encryption">Security</label>
        <div class="select-wrap">
          <select id="wifi-encryption" name="encryption">
            <option value="WPA">WPA/WPA2</option>
            <option value="WEP">WEP</option>
            <option value="nopass">No password</option>
          </select>
        </div>
      </div>
    </div>
  `,
  email: `
    <div>
      <label for="email-address">Email address</label>
      <input id="email-address" name="email" type="email" placeholder="hello@example.com" required />
    </div>
    <div>
      <label for="email-subject">Subject</label>
      <input id="email-subject" name="subject" type="text" placeholder="Hello from GetQRly" />
    </div>
    <div>
      <label for="email-body">Message</label>
      <textarea id="email-body" name="body" placeholder="Write your email message"></textarea>
    </div>
  `,
  vcard: `
    <div class="field-row">
      <div>
        <label for="vcard-name">Full name</label>
        <input id="vcard-name" name="name" type="text" placeholder="Alex Morgan" required />
      </div>
      <div>
        <label for="vcard-company">Company</label>
        <input id="vcard-company" name="company" type="text" placeholder="Company name" />
      </div>
    </div>
    <div class="field-row">
      <div>
        <label for="vcard-phone">Phone number</label>
        <input id="vcard-phone" name="phone" type="tel" placeholder="+1 555 123 4567" />
      </div>
      <div>
        <label for="vcard-email">Email address</label>
        <input id="vcard-email" name="email" type="email" placeholder="alex@example.com" />
      </div>
    </div>
    <div>
      <label for="vcard-role">Job title</label>
      <input id="vcard-role" name="role" type="text" placeholder="Marketing Director" />
    </div>
    <div>
      <label for="vcard-website">Website</label>
      <input id="vcard-website" name="website" type="url" placeholder="https://example.com" />
    </div>
  `,
  "business-card": `
    <div class="field-row">
      <div>
        <label for="business-card-name">Full name</label>
        <input id="business-card-name" name="name" type="text" placeholder="Alex Morgan" required />
      </div>
      <div>
        <label for="business-card-role">Job title</label>
        <input id="business-card-role" name="role" type="text" placeholder="Marketing Director" />
      </div>
    </div>
    <div>
      <label for="business-card-company">Company</label>
      <input id="business-card-company" name="company" type="text" placeholder="Company name" />
    </div>
    <div class="field-row">
      <div>
        <label for="business-card-phone">Phone</label>
        <input id="business-card-phone" name="phone" type="tel" placeholder="+1 555 123 4567" />
      </div>
      <div>
        <label for="business-card-email">Email</label>
        <input id="business-card-email" name="email" type="email" placeholder="alex@example.com" />
      </div>
    </div>
    <div>
      <label for="business-card-website">Website</label>
      <input id="business-card-website" name="website" type="url" placeholder="https://example.com" />
    </div>
    <div>
      <label for="business-card-address">Address</label>
      <textarea id="business-card-address" name="address" placeholder="123 Main Street, City, Country"></textarea>
    </div>
  `,
  "restaurant-menu": `
    <div>
      <label for="restaurant-name">Restaurant name</label>
      <input id="restaurant-name" name="restaurant" type="text" placeholder="The Garden Table" required />
    </div>
    <div>
      <label for="restaurant-menu-url">Menu URL</label>
      <input id="restaurant-menu-url" name="url" type="url" placeholder="https://example.com/menu" required />
      <p class="field-hint">Enter the public HTTPS address of your menu or ordering page.</p>
    </div>
    <div>
      <label for="restaurant-description">Short description <span>(optional)</span></label>
      <textarea id="restaurant-description" name="description" placeholder="Seasonal menu, daily specials, and online ordering"></textarea>
      <p class="field-hint">This helps you review the setup. The QR code opens the menu URL directly.</p>
    </div>
  `,
  phone: `
    <div>
      <label for="phone-number">Phone number</label>
      <input id="phone-number" name="phone" type="tel" placeholder="+1 555 123 4567" required />
      <p class="field-hint">Include your country code for best results.</p>
    </div>
  `,
  sms: `
    <div>
      <label for="sms-phone">Phone number</label>
      <input id="sms-phone" name="phone" type="tel" placeholder="+1 555 123 4567" required />
    </div>
    <div>
      <label for="sms-message">Message</label>
      <textarea id="sms-message" name="message" placeholder="Enter your text message"></textarea>
    </div>
  `,
  text: `
    <div>
      <label for="plain-text">Your text</label>
      <textarea id="plain-text" name="text" placeholder="Enter any text you want to share" required></textarea>
      <p class="field-hint">Keep it concise for easier scanning.</p>
    </div>
  `,
};

const qrType = document.querySelector("#qr-type");
const dynamicFields = document.querySelector("#dynamic-fields");
const qrForm = document.querySelector("#qr-form");
const qrCode = document.querySelector("#qr-code");
const placeholder = document.querySelector("#preview-placeholder");
const downloadButton = document.querySelector("#download-button");
const downloadSvgButton = document.querySelector("#download-svg-button");
const copyButton = document.querySelector("#copy-button");
const clearButton = document.querySelector("#clear-button");
const formError = document.querySelector("#form-error");
const actionStatus = document.querySelector("#action-status");
let qrInstance = null;

function trackAnalyticsEvent(name, parameters = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", name, parameters);
  }
}

function renderFields(type) {
  dynamicFields.innerHTML = fieldTemplates[type];
  formError.textContent = "";
}

function cleanPhoneNumber(value) {
  return value.replace(/[^\d+]/g, "");
}

function escapeWifiValue(value) {
  return value.replace(/([\\;,":])/g, "\\$1");
}

function escapeVcardValue(value) {
  return value.replace(/([\\,;])/g, "\\$1").replace(/\r?\n/g, "\\n");
}

function buildQrValue(type, data) {
  switch (type) {
    case "url":
      return data.get("url").trim();
    case "whatsapp": {
      const phone = cleanPhoneNumber(data.get("phone"));
      const message = data.get("message").trim();
      return `https://wa.me/${phone.replace("+", "")}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
    }
    case "wifi": {
      const encryption = data.get("encryption");
      const ssid = escapeWifiValue(data.get("ssid").trim());
      const password = escapeWifiValue(data.get("password").trim());
      return `WIFI:T:${encryption};S:${ssid};P:${password};;`;
    }
    case "email": {
      const email = data.get("email").trim();
      const query = new URLSearchParams();
      if (data.get("subject").trim()) query.set("subject", data.get("subject").trim());
      if (data.get("body").trim()) query.set("body", data.get("body").trim());
      return `mailto:${email}${query.toString() ? `?${query.toString()}` : ""}`;
    }
    case "vcard":
    case "business-card": {
      const name = escapeVcardValue(data.get("name").trim());
      const company = escapeVcardValue(data.get("company").trim());
      const phone = cleanPhoneNumber(data.get("phone"));
      const email = data.get("email").trim();
      const role = escapeVcardValue(data.get("role").trim());
      const website = data.get("website").trim();
      const address = type === "business-card" ? escapeVcardValue(data.get("address").trim()) : "";
      const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${name}`];
      if (company) lines.push(`ORG:${company}`);
      if (role) lines.push(`TITLE:${role}`);
      if (phone) lines.push(`TEL;TYPE=CELL:${phone}`);
      if (email) lines.push(`EMAIL:${email}`);
      if (website) lines.push(`URL:${website}`);
      if (address) lines.push(`ADR;TYPE=WORK:;;${address};;;;`);
      lines.push("END:VCARD");
      return lines.join("\n");
    }
    case "restaurant-menu":
      return data.get("url").trim();
    case "phone":
      return `tel:${cleanPhoneNumber(data.get("phone"))}`;
    case "sms": {
      const phone = cleanPhoneNumber(data.get("phone"));
      const message = data.get("message").trim();
      return `SMSTO:${phone}:${message}`;
    }
    case "text":
      return data.get("text").trim();
    default:
      return "";
  }
}

function resetPreview() {
  qrCode.innerHTML = "";
  qrCode.style.display = "none";
  placeholder.style.display = "block";
  downloadButton.disabled = true;
  downloadSvgButton.disabled = true;
  copyButton.disabled = true;
  actionStatus.textContent = "";
  qrInstance = null;
}

function generateQrCode(value) {
  qrCode.innerHTML = "";
  const contactCode = ["vcard", "business-card"].includes(qrType.value);

  try {
    qrInstance = new QRCode(qrCode, {
      text: value,
      width: 220,
      height: 220,
      colorDark: "#17162d",
      colorLight: "#ffffff",
      correctLevel: contactCode ? QRCode.CorrectLevel.L : QRCode.CorrectLevel.H,
    });
    qrCode.style.display = "block";
    placeholder.style.display = "none";
    downloadButton.disabled = false;
    downloadSvgButton.disabled = false;
    copyButton.disabled = false;
    trackAnalyticsEvent("generate_qr_code", {
      qr_type: qrType.value,
    });
  } catch {
    resetPreview();
    formError.textContent = "This QR code contains too much information. Shorten one or more fields and try again.";
  }
}

qrType.addEventListener("change", () => {
  renderFields(qrType.value);
  resetPreview();
});

qrForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.textContent = "";

  if (!qrForm.reportValidity()) {
    return;
  }

  if (typeof QRCode === "undefined") {
    formError.textContent = "The QR library could not load. Check your internet connection and try again.";
    return;
  }

  const value = buildQrValue(qrType.value, new FormData(qrForm));

  if (!value) {
    formError.textContent = "Please enter the information you want to encode.";
    return;
  }

  generateQrCode(value);
});

clearButton.addEventListener("click", () => {
  qrForm.reset();
  const defaultType = qrType.dataset.defaultType || "url";
  qrType.value = defaultType;
  renderFields(defaultType);
  resetPreview();
});

downloadButton.addEventListener("click", () => {
  const canvas = qrCode.querySelector("canvas");
  const image = qrCode.querySelector("img");
  const source = canvas ? canvas.toDataURL("image/png") : image?.src;

  if (!source) {
    return;
  }

  const link = document.createElement("a");
  link.download = `getqrly-${qrType.value}.png`;
  link.href = source;
  link.click();
});

function getSvgMarkup() {
  const modules = qrInstance?._oQRCode?.modules;
  const count = qrInstance?._oQRCode?.moduleCount;

  if (!modules || !count) return "";

  const quietZone = 4;
  const size = count + quietZone * 2;
  const cells = [];

  modules.forEach((row, y) => {
    row.forEach((isDark, x) => {
      if (isDark) cells.push(`<rect x="${x + quietZone}" y="${y + quietZone}" width="1" height="1"/>`);
    });
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff"/><g fill="#0b0d0c">${cells.join("")}</g></svg>`;
}

downloadSvgButton.addEventListener("click", () => {
  const svg = getSvgMarkup();
  if (!svg) return;

  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  const link = document.createElement("a");
  link.download = `getqrly-${qrType.value}.svg`;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
});

copyButton.addEventListener("click", async () => {
  const canvas = qrCode.querySelector("canvas");
  if (!canvas || !navigator.clipboard || typeof ClipboardItem === "undefined") {
    actionStatus.textContent = "Image copying is not supported in this browser.";
    return;
  }

  try {
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    actionStatus.textContent = "QR image copied to clipboard.";
  } catch {
    actionStatus.textContent = "Could not copy the image. Try downloading it instead.";
  }
});

document.querySelectorAll(".type-card").forEach((card) => {
  card.addEventListener("click", () => {
    qrType.value = card.dataset.type;
    renderFields(card.dataset.type);
    resetPreview();
    document.querySelector("#generator").scrollIntoView({ behavior: "smooth" });
  });
});

const requestedType = new URLSearchParams(window.location.search).get("type");
if (requestedType && fieldTemplates[requestedType]) {
  qrType.value = requestedType;
}

renderFields(qrType.value);
