const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const plan = document.getElementById("plan").value;
    const message = document.getElementById("message").value.trim();

    // Demo business WhatsApp number
    const gymNumber = "91XXXXXXXXXX";

    const text =
        "Hello Royal Fitness Gym,%0A%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Phone: " + encodeURIComponent(phone) + "%0A" +
        "Membership: " + encodeURIComponent(plan) + "%0A" +
        "Message: " + encodeURIComponent(message);

    const whatsappURL =
        "https://wa.me/" + gymNumber + "?text=" + text;

    window.open(whatsappURL, "_blank");
});