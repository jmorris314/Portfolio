const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (email === "" || message === "") {
    status.textContent = "Please fill in both fields.";
    return;
  }

  if (!email.includes("@")) {
    status.textContent = "Please enter a valid email address.";
    return;
  }

  status.textContent = "Thanks! Your message has been sent.";
  form.reset();
});