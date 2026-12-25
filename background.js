chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "eyeBreak") {
    chrome.storage.local.get(["duration"], (data) => {
      const duration = data.duration || 20;
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.id) {
          chrome.tabs.sendMessage(tabs[0].id, { action: "blur", duration }).catch(() => {});
        }
      });
    });
  }
});