let logs = JSON.parse(localStorage.getItem("studyvault-logs")) || [];
let editIndex = null;

const logsDiv = document.getElementById("logs");

function saveLog() {
  const type = learnType.value;

  if (!type || !date.value || !topic.value) {
    alert("Type, Date and Topic required");
    return;
  }

  const log = {
    type,
    date: date.value,
    topic: topic.value,
    details: details.value,
    plan: plan.value
  };

  if (editIndex !== null) {
    logs[editIndex] = log;
    editIndex = null;
  } else {
    logs.unshift(log);
  }

  localStorage.setItem("studyvault-logs", JSON.stringify(logs));
  clearForm();
  renderLogs(logs);
}

function renderLogs(data) {
  logsDiv.innerHTML = "";

  if (data.length === 0) {
    logsDiv.innerHTML = `<p style="opacity:0.6;text-align:center;">No entries yet</p>`;
    return;
  }

  data.forEach((log, i) => {
    logsDiv.innerHTML += `
      <div class="glass card">
        <h3>${log.type} | ${log.date}</h3>
        <p><b>Topic:</b> ${log.topic}</p>
        <p><b>Details:</b> ${log.details || "N/A"}</p>
        <p><b>Plan:</b> ${log.plan || "N/A"}</p>
        <button onclick="editLog(${i})">✏️ Edit</button>
        <button onclick="deleteLog(${i})">🗑 Delete</button>
      </div>
    `;
  });
}

function editLog(i) {
  const l = logs[i];
  learnType.value = l.type;
  date.value = l.date;
  topic.value = l.topic;
  details.value = l.details;
  plan.value = l.plan;
  editIndex = i;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteLog(i) {
  if (!confirm("Delete this entry?")) return;
  logs.splice(i, 1);
  localStorage.setItem("studyvault-logs", JSON.stringify(logs));
  renderLogs(logs);
}

function searchByDate() {
  renderLogs(logs.filter(l => l.date === searchDate.value));
}

function showAll() {
  searchDate.value = "";
  renderLogs(logs);
}

function clearForm() {
  document.querySelectorAll("input, textarea, select").forEach(e => e.value = "");
}

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
};

renderLogs(logs);
ruturaj