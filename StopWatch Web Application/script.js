let startTime, intervalId;
let running = false;
let elapsed = 0;

const timeDisplay = document.getElementById("time");
const startStopBtn = document.getElementById("startStop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  const centiseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
  return `${minutes}:${seconds}:${centiseconds}`;
}

function updateDisplay() {
  const now = Date.now();
  elapsed = now - startTime;
  timeDisplay.textContent = formatTime(elapsed);
}

startStopBtn.addEventListener("click", () => {
  if (!running) {
    startTime = Date.now() - elapsed;
    intervalId = setInterval(updateDisplay, 10);
    startStopBtn.textContent = "Pause";
    running = true;
  } else {
    clearInterval(intervalId);
    startStopBtn.textContent = "Start";
    running = false;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  elapsed = 0;
  running = false;
  timeDisplay.textContent = "00:00:00";
  startStopBtn.textContent = "Start";
  laps.innerHTML = '';
});

lapBtn.addEventListener("click", () => {
  if (!running) return;
  const lap = document.createElement("div");
  lap.className = "lap-item";
  lap.textContent = `Lap ${laps.children.length + 1}: ${formatTime(elapsed)}`;
  laps.appendChild(lap);
});

