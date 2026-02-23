const tos = document.getElementById("tos");
const button = document.querySelector("button");
const fields = document.querySelectorAll(".form-control");

fields.forEach((field) => {
  field.addEventListener("blur", (event) => {
    if (field.value === "") {
      field.classList.remove("is-valid");
    } else {
      field.classList.add("is-valid");
    }
    checkForm();
  });
});

const allFieldsValid = () => {
  let allValid = true;
  fields.forEach((field) => {
    if (!field.classList.contains("is-valid")) {
      allValid = false;
    }
  });
  return allValid;
};

tos.addEventListener("change", (event) => {
  checkForm();
});

const checkForm = () => {
  if (tos.checked && allFieldsValid()) {
    button.disabled = false;
    button.innerText = "Submit your info";
  } else {
    button.disabled = true;
    button.innerText = "Please fill all fields";
  }
};

button.addEventListener("click", (event) => {
  event.preventDefault();
  console.log("clicou no botão");
});
