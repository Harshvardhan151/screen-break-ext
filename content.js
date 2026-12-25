chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "blur") {
    if (document.getElementById("eye-care-blur-overlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "eye-care-blur-overlay";
    Object.assign(overlay.style, {
      position: "fixed",
      top: "0",
      left: "0",
      width: "100vw",
      height: "100vh",
      backdropFilter: "blur(6px)",
      backgroundColor: "rgba(0, 0, 0, 0.15)",
      zIndex: "2147483647",
      pointerEvents: "none"
    });

    document.body.appendChild(overlay);
    setTimeout(() => overlay.remove(), message.duration * 1000);
  }
});