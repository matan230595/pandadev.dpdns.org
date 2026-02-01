const btn = document.getElementById("btn");
const statusEl = document.getElementById("status");
const hostEl = document.getElementById("host");

hostEl.textContent = window.location.host || "(local)";

btn.addEventListener("click", () => {
  const now = new Date();
  statusEl.textContent = "✅ JS עובד! " + now.toLocaleString("he-IL");
});