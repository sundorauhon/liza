document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_950wegh",
        "YOUR_TEMPLATE_ID",
        this
    ).then(function() {
        document.getElementById("status").innerText = "✅ Message sent successfully!";
        document.getElementById("contactForm").reset();
    }, function(error) {
        document.getElementById("status").innerText = "❌ Failed to send message. Please try again.";
        console.log(error);
    });
});
