chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "eyeBreak") {
    chrome.storage.local.get(["duration", "pausedUntil"], (data) => {
      if (data.pausedUntil && data.pausedUntil > Date.now()) return;
      const duration = data.duration || 20;
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.id) {
          chrome.tabs.sendMessage(tabs[0].id, { action: "blur", duration }).catch(() => {});
        }
      });
    });
  } else if (alarm.name === "resumeBreak") {
    chrome.storage.local.get(["interval"], (data) => {
      const interval = data.interval || 20;
      chrome.storage.local.set({ pausedUntil: null }, () => {
        chrome.alarms.create("eyeBreak", { periodInMinutes: interval });
      });
    });
  }
});