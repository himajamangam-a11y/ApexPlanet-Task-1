// Welcome button interaction
function showWelcome() {
    alert("Hello! Welcome to my portfolio! 💜");
}

// Contact form interaction
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const status = document.getElementById("formStatus");

    status.textContent =
        "Thank you, " + name + "! Your message has been received. 💜";

    contactForm.reset();
});

// Check JavaScript connection
console.log("JavaScript connected successfully!");