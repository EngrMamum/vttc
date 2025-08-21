// this code for live date & time
setInterval(() => {
    document.getElementById("clock").textContent =
        new Date().toLocaleString();
}, 1000);

// this code for form validation
function submitForm(event) {
   

    const email = document.getElementById("inputEmail").value.trim();
    const phone = document.getElementById("inputMobile").value.trim();

    // Email validation: must be gmail or yahoo
    const emailPattern = /^[\w.-]+@(gmail\.com|yahoo\.com)$/i;

    // Phone validation: exactly 11 digits, numbers only
    const phonePattern = /^\d{11}$/;

    if (!emailPattern.test(email)) {
      alert("Please enter a valid Gmail or Yahoo email address.");
      return;
    }

    if (!phonePattern.test(phone)) {
      alert("Phone number must be numeric and exactly 11 digits.");
      return;
    }
    alert("Form submitted successfully!");
}