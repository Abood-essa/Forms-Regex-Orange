const form = document.querySelector(".info-form");

const firstName = document.getElementById("firstname");
const lastName = document.getElementById("lastname");
const email = document.getElementById("email");

const outFirst = document.getElementById("outFirst");
const outLast = document.getElementById("outLast");
const outEmail = document.getElementById("outEmail");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const fName = firstName.value;
  const lName = lastName.value;
  const userEmail = email.value;

  outFirst.textContent = fName;
  outLast.textContent = lName;
  outEmail.textContent = userEmail;
});
