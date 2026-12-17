import { serverUrl } from "./serverUrl.js";

// Online play is enabled only while the backend answers.
const CHECK_TIMEOUT_MS = 8000;
const CHECK_EVERY_MS   = 10000;

const status   = document.getElementById("server-status");
const controls = document.querySelectorAll("#btn-create-room, #join-code-input, #btn-join-room");

function isServerUp() {
  return new Promise((resolve) => {
    const ws = new WebSocket(serverUrl);
    const finish = (up) => {
      clearTimeout(timer);
      resolve(up);
      ws.close();
    };
    const timer = setTimeout(() => finish(false), CHECK_TIMEOUT_MS);
    ws.onopen  = () => finish(true);
    ws.onclose = () => finish(false);
  });
}

async function check() {
  const up = await isServerUp();
  controls.forEach((control) => { control.disabled = !up; });
  status.textContent = up ? "" : "Multiplayer is not available right now. You can still play solo.";
  setTimeout(check, CHECK_EVERY_MS);
}

check();
