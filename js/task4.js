const form = document.getElementById("registerForm");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const birthDate = document.getElementById("birthDate");
const email = document.getElementById("email");
const confirmEmail = document.getElementById("confirmEmail");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const birthDateError = document.getElementById("birthDateError");
const emailError = document.getElementById("emailError");
const confirmEmailError = document.getElementById("confirmEmailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const bottomText = document.getElementById("bottomText");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  clearErrors();

  let isValid = true;

  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const birthDateValue = birthDate.value.trim();
  const emailValue = email.value.trim();
  const confirmEmailValue = confirmEmail.value.trim();
  const passwordValue = password.value;
  const confirmPasswordValue = confirmPassword.value;

  const nameRegex = /^[A-Za-z]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (firstNameValue === "") {
    firstNameError.innerText = "First name is required.";
    isValid = false;
  } else if (!nameRegex.test(firstNameValue)) {
    firstNameError.innerText = "Letters only.";
    isValid = false;
  }

  if (lastNameValue === "") {
    lastNameError.innerText = "Last name is required.";
    isValid = false;
  } else if (!nameRegex.test(lastNameValue)) {
    lastNameError.innerText = "Letters only.";
    isValid = false;
  }

  if (birthDateValue === "") {
    birthDateError.innerText = "Please enter a valid date.";
    isValid = false;
  } else {
    const parsedDate = new Date(birthDateValue);
    if (isNaN(parsedDate.getTime())) {
      birthDateError.innerText = "Please enter a valid date.";
      isValid = false;
    }
  }

  if (emailValue === "") {
    emailError.innerText = "Email is required.";
    isValid = false;
  } else if (!emailRegex.test(emailValue)) {
    emailError.innerText = "Please enter a valid email.";
    isValid = false;
  }

  if (confirmEmailValue === "") {
    confirmEmailError.innerText = "Please confirm your email.";
    isValid = false;
  } else if (emailValue !== confirmEmailValue) {
    confirmEmailError.innerText = "Emails do not match.";
    isValid = false;
  }

  if (passwordValue === "") {
    passwordError.innerText = "Password is required.";
    isValid = false;
  } else if (!isValidPassword(passwordValue)) {
    passwordError.innerText =
      "Password must start with a capital letter, include 2 numbers, 1 special character, and be 8-32 characters.";
    isValid = false;
  }

  if (confirmPasswordValue === "") {
    confirmPasswordError.innerText = "Please confirm your password.";
    isValid = false;
  } else if (passwordValue !== confirmPasswordValue) {
    confirmPasswordError.innerText = "Passwords do not match.";
    isValid = false;
  }

  if (isValid) {
    bottomText.innerText = "Form submitted successfully.";
    form.reset();
  } else {
    bottomText.innerText = "Please fix the errors above to submit the form.";
  }
});

function clearErrors() {
  firstNameError.innerText = "";
  lastNameError.innerText = "";
  birthDateError.innerText = "";
  emailError.innerText = "";
  confirmEmailError.innerText = "";
  passwordError.innerText = "";
  confirmPasswordError.innerText = "";
}

function isValidPassword(password) {
  const regex = /^(?=.*\d.*\d)(?=.*[^A-Za-z0-9])[A-Z].{7,31}$/;
  return regex.test(password);
}
// function isValidPassword(password) {
//   if (password.length < 8 || password.length > 32) {
//     return false;
//   }

//   const firstChar = password[0];
//   if (firstChar < "A" || firstChar > "Z") {
//     return false;
//   }

//   let numbersCount = 0;
//   let specialCount = 0;

//   for (let i = 0; i < password.length; i++) {
//     const ch = password[i];

//     if (ch >= "0" && ch <= "9") {
//       numbersCount++;
//     } else if (!(ch >= "a" && ch <= "z") && !(ch >= "A" && ch <= "Z")) {
//       specialCount++;
//     }
//   }

//   if (numbersCount < 2) {
//     return false;
//   }

//   if (specialCount < 1) {
//     return false;
//   }

//   return true;
// }
