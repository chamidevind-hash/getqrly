const modal = document.querySelector("#qr-preview-modal");

function trackRedirectEvent(queryName, eventName) {
  const url = new URL(window.location.href);
  if (url.searchParams.get(queryName) !== "1" || typeof window.gtag !== "function") return;

  window.gtag("event", eventName, {
    transport_type: "beacon",
  });
  url.searchParams.delete(queryName);
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
}

trackRedirectEvent("welcome", "sign_up");
trackRedirectEvent("created", "create_dynamic_qr");

if (modal) {
  const modalTitle = document.querySelector("#qr-modal-title");
  const modalImage = document.querySelector("#qr-modal-image");
  const modalUrl = document.querySelector("#qr-modal-url");
  const downloadQr = document.querySelector("#modal-download-qr");
  const downloadSvg = document.querySelector("#modal-download-svg");
  const copyUrlButton = document.querySelector("#modal-copy-url");
  const copyStatus = document.querySelector("#copy-status");
  let lastTrigger = null;

  async function copyQrUrl(url) {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      const input = document.createElement("textarea");
      input.value = url;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.append(input);
      input.select();
      const copied = document.execCommand("copy");
      input.remove();
      return copied;
    }
  }

  function openModal(trigger) {
    const { qrUrl, qrImage, qrSvg, qrSlug } = trigger.dataset;
    lastTrigger = trigger;
    modalTitle.textContent = qrSlug;
    modalImage.src = qrImage;
    modalImage.alt = `QR code for ${qrSlug}`;
    modalUrl.textContent = qrUrl;
    downloadQr.href = `${qrImage}?download=1`;
    downloadSvg.href = `${qrSvg}?download=1`;
    copyUrlButton.dataset.qrUrl = qrUrl;
    copyStatus.textContent = "";
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    modalImage.src = "";
    lastTrigger?.focus();
  }

  document.querySelectorAll(".preview-qr-button").forEach((button) => {
    button.addEventListener("click", () => openModal(button));
  });

  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  document.querySelectorAll(".copy-qr-url").forEach((button) => {
    button.addEventListener("click", async () => {
      const copied = await copyQrUrl(button.dataset.qrUrl);
      const original = button.textContent;
      button.textContent = copied ? "Copied" : "Copy failed";
      setTimeout(() => { button.textContent = original; }, 1600);
    });
  });

  copyUrlButton.addEventListener("click", async () => {
    const copied = await copyQrUrl(copyUrlButton.dataset.qrUrl);
    copyStatus.textContent = copied ? "QR URL copied to clipboard." : "Could not copy the QR URL.";
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}
