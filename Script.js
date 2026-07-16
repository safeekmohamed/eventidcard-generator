// Auto Event ID
let count = 1;

// Generate Button
document.getElementById("generate").addEventListener("click", function () {

    // Get Input Values
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;
    let venue = document.getElementById("venue").value;
    let userId = document.getElementById("id").value;

    // Auto Event ID
    let eventId = "EVT" + String(count).padStart(3, "0");
    count++;

    // Display Details
    document.getElementById("cardName").textContent =
        name || "Your Name";

    document.getElementById("cardId").textContent =
        userId || eventId;

    document.getElementById("cardRole").textContent =
        role;

    document.getElementById("cardEmail").textContent =
        email || "example@gmail.com";

    document.getElementById("cardPhone").textContent =
        phone || "9876543210";

    document.getElementById("cardDate").textContent =
        date || "01-01-2026";

    document.getElementById("cardVenue").textContent =
        venue || "Chennai";

    // Change Image Based on Role
    if (role == "Participant") {
        document.getElementById("cardPhoto").src = "images/participant.png";
    }
    else if (role == "Speaker") {
        document.getElementById("cardPhoto").src = "images/speaker.png";
    }
    else if (role == "Volunteer") {
        document.getElementById("cardPhoto").src = "images/volunteer.png";
    }
    else if (role == "Organizer") {
        document.getElementById("cardPhoto").src = "images/organizer.png";
    }
    else if (role == "VIP") {
        document.getElementById("cardPhoto").src = "images/vip.png";
    }

});

// Reset Button
document.getElementById("reset").addEventListener("click", function () {

    document.getElementById("name").value = "";
    document.getElementById("id").value = "";
    document.getElementById("role").selectedIndex = 0;
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("date").value = "";
    document.getElementById("venue").value = "";

    document.getElementById("cardName").textContent = "Your Name";
    document.getElementById("cardId").textContent = "EVT001";
    document.getElementById("cardRole").textContent = "Participant";
    document.getElementById("cardEmail").textContent = "example@gmail.com";
    document.getElementById("cardPhone").textContent = "9876543210";
    document.getElementById("cardDate").textContent = "01-01-2026";
    document.getElementById("cardVenue").textContent = "Chennai";

    // Default Image
    document.getElementById("cardPhoto").src = "images/participant.png";
});