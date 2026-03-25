const form = document.querySelector(".info-form");

const firstName = document.getElementById("firstname");
const lastName = document.getElementById("lastname");
const email = document.getElementById("email");

const firstError = document.getElementById("firstError");
const lastError = document.getElementById("lastError");
const emailError = document.getElementById("emailError");

const outFirst = document.getElementById("outFirst");
const outLast = document.getElementById("outLast");
const outEmail = document.getElementById("outEmail");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;
  firstError.textContent = "";
  lastError.textContent = "";
  emailError.textContent = "";

  const nameRegex = /^[A-Za-z]+$/;

  if (firstName.value === "") {
    firstError.textContent = "First name is required";
    isValid = false;
  } else if (!nameRegex.test(firstName.value)) {
    firstError.textContent = "Only letters allowed";
    isValid = false;
  }

  if (lastName.value === "") {
    lastError.textContent = "Last name is required";
    isValid = false;
  } else if (!nameRegex.test(lastName.value)) {
    lastError.textContent = "Only letters allowed";
    isValid = false;
  }

  if (email.value === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  }

  if (isValid) {
    outFirst.textContent = firstName.value;
    outLast.textContent = lastName.value;
    outEmail.textContent = email.value;

    form.reset();
  }
});
