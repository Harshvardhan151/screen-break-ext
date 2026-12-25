document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["interval", "duration"], (data) => {
    if (data.interval) document.getElementById("interval").value = data.interval;
    if (data.duration) document.getElementById("duration").value = data.duration;
  });
});

document.getElementById("save").addEventListener("click", () => {
  const interval = parseFloat(document.getElementById("interval").value) || 20;
  const duration = parseInt(document.getElementById("duration").value, 10) || 20;

  chrome.storage.local.set({ interval, duration }, () => {
    chrome.alarms.clear("eyeBreak", () => {
      chrome.alarms.create("eyeBreak", { periodInMinutes: interval });
      window.close();
    });
  });
});