// =========================================
// PATIENT DASHBOARD – Charts & Alerts
// =========================================

// Fake heart rate data generator
function generateHeartRate() {
    return Math.floor(Math.random() * (100 - 65) + 65);
}

// Notification function
function showNotification(message, type = "info") {
    const alertBox = document.createElement("div");
    alertBox.className = `alert ${type}`;
    alertBox.textContent = message;
    document.body.appendChild(alertBox);

    setTimeout(() => { alertBox.remove(); }, 3000);
}

// Welcome message
showNotification("Welcome back! Your health data is updated.", "success");

// === HEART RATE CHART USING Chart.js ===
const ctx = document.getElementById("heartRateChart");

let heartData = {
    labels: [],
    datasets: [{
        label: "Heart Rate (bpm)",
        data: [],
        borderWidth: 2,
        tension: 0.3
    }]
};

let heartChart = new Chart(ctx, {
    type: "line",
    data: heartData,
});

// Update chart every 3 seconds
setInterval(() => {
    const rate = generateHeartRate();

    heartData.labels.push(new Date().toLocaleTimeString());
    heartData.datasets[0].data.push(rate);

    if (heartData.labels.length > 10) {
        heartData.labels.shift();
        heartData.datasets[0].data.shift();
    }

    heartChart.update();

    // alert condition
    if (rate > 95) {
        showNotification("⚠ High Heart Rate Detected!", "danger");
    }

}, 3000);


// === Sidebar Toggle ===
const toggleBtn = document.querySelector(".sidebar-toggle");
const sidebar = document.querySelector(".sidebar");

if(toggleBtn){
    toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });
}
