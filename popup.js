const statusEl = document.getElementById("status");
const pauseBtn = document.getElementById("pauseBtn");

function updatePauseUI(pausedUntil) {
  if (pausedUntil && pausedUntil > Date.now()) {
    const minsLeft = Math.ceil((pausedUntil - Date.now()) / 60000);
    statusEl.textContent = `Paused (${minsLeft} min remaining)`;
    pauseBtn.textContent = "Resume Now";
  } else {
    statusEl.textContent = "Active";
    pauseBtn.textContent = "Pause Extension";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["interval", "duration", "pauseDuration", "pausedUntil"], (data) => {
    if (data.interval) document.getElementById("interval").value = data.interval;
    if (data.duration) document.getElementById("duration").value = data.duration;
    if (data.pauseDuration) document.getElementById("pauseDuration").value = data.pauseDuration;
    updatePauseUI(data.pausedUntil);
  });
});

document.getElementById("save").addEventListener("click", () => {
  const interval = parseFloat(document.getElementById("interval").value) || 20;
  const duration = parseInt(document.getElementById("duration").value, 10) || 20;

  chrome.storage.local.set({ interval, duration, pausedUntil: null }, () => {
    chrome.alarms.clearAll(() => {
      chrome.alarms.create("eyeBreak", { periodInMinutes: interval });
      window.close();
    });
  });
});

pauseBtn.addEventListener("click", () => {
  chrome.storage.local.get(["pausedUntil", "interval"], (data) => {
    if (data.pausedUntil && data.pausedUntil > Date.now()) {
      const interval = data.interval || 20;
      chrome.storage.local.set({ pausedUntil: null }, () => {
        chrome.alarms.clear("resumeBreak", () => {
          chrome.alarms.create("eyeBreak", { periodInMinutes: interval });
          updatePauseUI(null);
        });
      });
    } else {
      const pauseDuration = parseFloat(document.getElementById("pauseDuration").value) || 30;
      const pausedUntil = Date.now() + pauseDuration * 60000;

      chrome.storage.local.set({ pauseDuration, pausedUntil }, () => {
        chrome.alarms.clear("eyeBreak", () => {
          chrome.alarms.create("resumeBreak", { delayInMinutes: pauseDuration });
          updatePauseUI(pausedUntil);
        });
      });
    }
  });
});