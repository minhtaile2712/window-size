const sizePresets = [
  [664, 457],
  [724, 485],
  [768],
  [960, 600],
  [1280, 800],
  [1440, 900],
  [1536, 960],
  [1920, 1200],
];

const [win, [tab]] = await Promise.all([
  chrome.windows.getCurrent(),
  chrome.tabs.query({ active: true, currentWindow: true }),
]);

// Inner size of the active tab when the popup opened.
// null if there is no content script to ask.
const size = await chrome.tabs
  .sendMessage(tab.id, { type: "getSize" })
  .catch(() => null);

async function resize(width, height) {
  if (win.state !== "normal") {
    await chrome.windows.update(win.id, { state: "normal" });
  }

  const zoom = await chrome.tabs.getZoom(tab.id);

  const frameWidth = win.width - Math.round(size.innerWidth * zoom);
  const frameHeight = win.height - Math.round(size.innerHeight * zoom);

  await chrome.windows.update(win.id, {
    width: Math.round(width * zoom) + frameWidth,
    ...(height && { height: Math.round(height * zoom) + frameHeight }),
  });
}

document.getElementById("inner-size").textContent = size
  ? `${size.innerWidth}x${size.innerHeight}`
  : "Unavailable";

const container = document.getElementById("buttons");

sizePresets.forEach(([width, height]) => {
  const btn = document.createElement("button");
  btn.textContent = `${width}x${height ?? "Any"}`;
  btn.disabled = !size;
  btn.addEventListener("click", () => resize(width, height));
  container.appendChild(btn);
});
