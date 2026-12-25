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
      backgroundColor: "rgba(0, 0, 0, 0.35)",
      zIndex: "2147483647",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif",
      color: "#ffffff",
      textAlign: "center"
    });

    const text = document.createElement("div");
    text.textContent = "Time for an eye break. Please look away from the screen.";
    Object.assign(text.style, {
      fontSize: "24px",
      fontWeight: "600",
      marginBottom: "20px",
      textShadow: "0 2px 6px rgba(0, 0, 0, 0.5)"
    });

    const dismissBtn = document.createElement("button");
    dismissBtn.textContent = "Dismiss";
    Object.assign(dismissBtn.style, {
      padding: "10px 24px",
      fontSize: "16px",
      border: "none",
      borderRadius: "6px",
      backgroundColor: "#ffffff",
      color: "#222222",
      cursor: "pointer",
      fontWeight: "600"
    });

    const timer = setTimeout(() => overlay.remove(), message.duration * 1000);

    dismissBtn.addEventListener("click", () => {
      clearTimeout(timer);
      overlay.remove();
    });

    overlay.appendChild(text);
    overlay.appendChild(dismissBtn);
    document.body.appendChild(overlay);
  }
});