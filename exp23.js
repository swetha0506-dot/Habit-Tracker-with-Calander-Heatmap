const heatmap = document.getElementById("heatmap");
const totalDaysEl = document.getElementById("totalDays");
const streakEl = document.getElementById("streak");
const longestStreakEl = document.getElementById("longestStreak");
const todayStatus = document.getElementById("todayStatus");

let habitData = JSON.parse(localStorage.getItem("habitData")) || {};

// Generate last 90 days
function generateHeatmap() {
  heatmap.innerHTML = "";

  const today = new Date();
  for (let i = 89; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);

    const dateStr = date.toISOString().split("T")[0];

    const dayDiv = document.createElement("div");
    dayDiv.classList.add("day");

    if (habitData[dateStr]) {
      if (habitData[dateStr] >= 3) {
        dayDiv.classList.add("high");
      } else if (habitData[dateStr] == 2) {
        dayDiv.classList.add("medium");
      } else {
        dayDiv.classList.add("active");
      }
    }

    heatmap.appendChild(dayDiv);
  }

  updateInsights();
}

function logToday() {
  const today = new Date().toISOString().split("T")[0];

  if (!habitData[today]) {
    habitData[today] = 1;
  } else {
    habitData[today]++;
  }

  localStorage.setItem("habitData", JSON.stringify(habitData));
  todayStatus.innerText = "Logged today! Count: " + habitData[today];
  generateHeatmap();
}

function updateInsights() {
  const dates = Object.keys(habitData).sort();
  totalDaysEl.innerText = dates.length;

  let streak = 0;
  let longest = 0;
  let currentStreak = 0;

  let prevDate = null;

  dates.forEach(dateStr => {
    const date = new Date(dateStr);

    if (prevDate) {
      const diff = (date - prevDate) / (1000 * 60 * 60 * 24);
      if (diff === 1) {
        currentStreak++;
      } else {
        currentStreak = 1;
      }
    } else {
      currentStreak = 1;
    }

    if (currentStreak > longest) longest = currentStreak;

    prevDate = date;
  });

  streakEl.innerText = currentStreak;
  longestStreakEl.innerText = longest;
}

generateHeatmap();
