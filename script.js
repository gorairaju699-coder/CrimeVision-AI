
const ctx = document.getElementById("crimeChart");

new Chart(ctx, {
    type: "bar",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
            label: "Crime Cases",
            data: [120, 95, 150, 80, 135, 110],
            backgroundColor: [
                "#ff4d4d",
                "#ffb347",
                "#4da6ff",
                "#2ecc71",
                "#9b59b6",
                "#3498db"
            ]
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        }
    }
})
const dashboardBtn = document.getElementById("dashboardBtn");
const firBtn = document.getElementById("firBtn");

const dashboardPage = document.getElementById("dashboardPage");
const firPage = document.getElementById("firPage");

dashboardBtn.onclick = () => {
    dashboardPage.style.display = "block";
    firPage.style.display = "none";
};

firBtn.onclick = () => {
    dashboardPage.style.display = "none";
    firPage.style.display = "block";
};