const button = document.querySelector(".search-btn");

button.addEventListener("click", function () {

    const input = document.querySelector("input").value;

    if(input === "104430006202600001"){

        alert(
`FIR Found

Crime : Robbery
Status : Under Investigation
Police Station : Bangalore Central
Officer : Ravi Kumar`
        );

    }else{

        alert("FIR Not Found");

    }

})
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
});