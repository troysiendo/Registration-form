document.getElementById("regForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let firstName = document.getElementById("firstName").value.trim();
  let lastName = document.getElementById("lastName").value.trim();
  let contact = document.getElementById("contact").value.trim();
  let email = document.getElementById("email").value.trim();
  let batch = document.getElementById("batch").value.trim();
  let technology = document.getElementById("technology").value;
  let idNumber = document.getElementById("idNumber").value.trim();

  let errors = {
    firstName: document.getElementById("firstNameError"),
    lastName: document.getElementById("lastNameError"),
    contact: document.getElementById("contactError"),
    email: document.getElementById("emailError"),
    batch: document.getElementById("batchError"),
    technology: document.getElementById("technologyError"),
    idNumber: document.getElementById("idNumberError"),
  };

  for (let key in errors) {
    errors[key].textContent = "";
  }

  let valid = true;

  if (firstName === "") {
    errors.firstName.textContent = "Required";
    valid = false;
  }
  if (lastName === "") {
    errors.lastName.textContent = "Required";
    valid = false;
  }
  if (contact === "" || !/^[0-9]{10,11}$/.test(contact)) {
    errors.contact.textContent = "Atleast 11 digit number";
    valid = false;
  }
  if (email === "" || ! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email.textContent = "Enter a valid email";
    valid = false;
  }
  if (batch === "" || !/^[0-9]+$/.test(batch)) {
  errors.batch.textContent = "Required";
  valid = false;
}
  if (technology === "") {
    errors.technology.textContent = "Please select a technology";
    valid = false;
  }
  if (idNumber === "" || !/^[0-9]+$/.test(idNumber)) {
    errors.idNumber.textContent = "Must be numeric";
    valid = false;
  }

  if (valid) {
    alert("Registration successful!");
    document.getElementById("regForm").reset();
  }
});