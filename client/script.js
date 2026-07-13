// Dashboard Stats
async function loadDashboardStats() {

    try {

        const response = await fetch(
            "https://crimevision-ai-60077520197.development.catalystserverless.in/server/dashboardStats/execute"
        );

        const result = await response.json();
        const data = JSON.parse(result.output);

        if (data.success) {

            const totalFirElement = document.getElementById("totalFIR");

            if (totalFirElement) {
                totalFirElement.innerText = data.totalFIR;
            }

        } else {

            console.log(data.message);

        }

    } catch (error) {

        console.log("Dashboard Error:", error);

    }

}

// Load Pages
function loadPage(page){

    fetch(`pages/${page}.html`)
    .then(res => res.text())
    .then(data => {

        document.getElementById("content").innerHTML = data;

        // Dashboard
        if(page === "dashboard"){
            loadDashboardStats();
        }

        // FIR
        if(page === "fir"){

            const saveBtn = document.getElementById("saveFirBtn");

            if(saveBtn){

                saveBtn.addEventListener("click", function(){

                    const firData = {

                        fir_number: document.getElementById("firNumber").value,
                        fir_date: document.getElementById("firDate").value,
                        complainant_name: document.getElementById("complainantName").value,
                        mobile_number: document.getElementById("mobileNumber").value,
                        district: document.getElementById("district").value,
                        police_station: document.getElementById("policeStation").value,
                        crime_type: document.getElementById("crimeType").value,
                        incident_time: document.getElementById("incidentTime").value,
                        description: document.getElementById("description").value

                    };

                    fetch("http://localhost:3000/server/crime_vision_ai_function/execute", {

                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(firData)

                    })
                    .then(res => res.json())
                    .then(result => {

                        console.log("SERVER RESPONSE:", result);

                        if(result.output){

                            const response = JSON.parse(result.output);
                            alert(response.message);

                        }else if(result.success){

                            alert(result.message);

                        }else{

                            alert("FIR Saved Successfully");

                        }

                    })
                    .catch(err => {

                        console.log(err);
                        alert("Error Saving FIR");

                    });

                });

            }

        }

    });

}

// Default Page
window.onload = function(){

    loadPage("dashboard");

};