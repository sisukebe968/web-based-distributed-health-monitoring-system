// =========================================
// DOCTOR DASHBOARD – Patient Tools
// =========================================

// Demo patient list
const patients = [
    { name: "John Mark", age: 29, condition: "High BP" },
    { name: "Sara Tuke", age: 33, condition: "Diabetes" },
    { name: "Mele Getu", age: 22, condition: "Normal" },
    { name: "James Lee", age: 45, condition: "Heart Issue" },
];

// Display patient list
function loadPatients(list) {
    const tableBody = document.querySelector("#patientTable");
    tableBody.innerHTML = "";

    list.forEach((p, i) => {
        tableBody.innerHTML += `
            <tr>
                <td>${i+1}</td>
                <td>${p.name}</td>
                <td>${p.age}</td>
                <td>${p.condition}</td>
            </tr>
        `;
    });
}

loadPatients(patients);

// === SEARCH ===
const searchInput = document.querySelector("#searchPatient");

searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();

    const filtered = patients.filter(p =>
        p.name.toLowerCase().includes(keyword)
    );

    loadPatients(filtered);
});

// === ANALYTICS CHART ===
const ctx = document.querySelector("#patientStatsChart");

new Chart(ctx, {
    type: "bar",
    data: {
        labels: ["Healthy", "Moderate", "Critical"],
        datasets: [{
            label: "Patient Status Overview",
            data: [10, 5, 2],
            borderWidth: 1
        }]
    }
});
