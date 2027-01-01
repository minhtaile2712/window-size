const report = () =>
  chrome.runtime.sendMessage({ type: "width", width: window.innerWidth });

let pending = false;
window.addEventListener("resize", () => {
  if (pending) return;
  pending = true;
  setTimeout(() => {
    pending = false;
    report();
  }, 250);
});
window.addEventListener("pageshow", report);

chrome.runtime.onMessage.addListener((msg, _, sendResponse) => {
  if (msg.type === "getSize") {
    sendResponse({
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
    });
  }
});
