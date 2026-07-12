// Load Sidebar
fetch("components/sidebar.html")
.then(res => res.text())
.then(data => {
    document.getElementById("sidebar").innerHTML = data;
});

// Load Topbar
fetch("components/topbar.html")
.then(res => res.text())
.then(data => {
    document.getElementById("topbar").innerHTML = data;
});

// Load Pages
function loadPage(page){

    fetch(`pages/${page}.html`)
    .then(res => res.text())
    .then(data => {

        document.getElementById("content").innerHTML = data;

        // FIR Page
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

                    console.log(firData);

                    fetch("http://localhost:3000/server/crime_vision_ai_function/execute", {

                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(firData)

                    })
                    .then(res => res.json())
                    .then(result => {

                        console.log(result);

                        alert("FIR Saved Successfully!");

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