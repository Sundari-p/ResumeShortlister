document.getElementById("leadForm")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    const lead = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        source: document.getElementById("source").value,
        status: "New"
    };

    try {

        const response = await fetch(
            "http://localhost:5000/api/leads",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(lead)
            }
        );

        if(response.ok){

            alert("Lead Added Successfully");

            window.location.href =
            "dashboard.html";

        }

    } catch (error) {

        console.log(error);

    }

});