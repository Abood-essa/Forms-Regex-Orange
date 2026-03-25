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
const outMobile = document.getElementById("outMobile");

const mobile = document.getElementById("mobile");

const mobileError = document.getElementById("mobileError");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  firstError.textContent = "";
  lastError.textContent = "";
  emailError.textContent = "";
  mobileError.textContent = "";

  const nameRegex = /^[A-Za-z]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobileRegex = /^\d{10}$/;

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
  } else if (!emailRegex.test(email.value)) {
    emailError.textContent = "Invalid email format";
    isValid = false;
  }

  if (mobile.value === "") {
    mobileError.textContent = "Mobile is required";
    isValid = false;
  } else if (!mobileRegex.test(mobile.value)) {
    mobileError.textContent = "Must be exactly 10 digits";
    isValid = false;
  }

  if (isValid) {
    outFirst.textContent = firstName.value;
    outLast.textContent = lastName.value;
    outEmail.textContent = email.value;
    outMobile.textContent = mobile.value;
    form.reset();
  }
});
