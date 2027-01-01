chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.type === "width" && sender.tab) {
    chrome.action.setBadgeText({
      tabId: sender.tab.id,
      text: String(msg.width),
    });
  }
});
