const form = document.querySelector("form");

const email = document.querySelector("#email");
email.addEventListener("change", () => {
    if (email.validity.typeMismatch) {
        email.setCustomValidity("I am expecting an email address");
        email.reportValidity();
    }
    else {
        email.setCustomValidity("");
    }
});

const country = document.querySelector("#country")
const postalCode = document.querySelector("#postal-code");

const constraints = {
    Swiss: [
      "^(CH-)?\\d{4}$",
      "Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
    ],
    France: [
      "^(F-)?\\d{5}$",
      "French postal codes must have exactly 5 digits: e.g. F-75012 or 75012",
    ],
    Ger: [
      "^(D-)?\\d{5}$",
      "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
    ]
}

postalCode.addEventListener("change", () => {
    const countryVal = country.value;
    const constraint = new RegExp(constraints[countryVal][0], "");
    if(constraint.test(postalCode.value)) {
        postalCode.setCustomValidity("");
    }
    else {
        postalCode.setCustomValidity(constraints[countryVal][1]);
        postalCode.reportValidity();
    }
});

const password = document.querySelector('#password');
password.addEventListener("change", () => {
    if(password.value.length >= 8) {
        password.setCustomValidity("");
    }
    else {
        password.setCustomValidity("Password must have 8 or more characters");
        password.reportValidity();
    }
})

const confirmedPass = document.querySelector("#confirm");
confirmedPass.addEventListener("change", () => {
    if(confirmedPass.value === password.value) {
        confirmedPass.setCustomValidity("");
    }
    else {
        confirmedPass.setCustomValidity("Password does not match");
        confirmedPass.reportValidity();
    }
});

const submit =  document.querySelector("button");
submit.addEventListener("click", (event) => {
    event.preventDefault();
    if(form.checkValidity()) {
        alert("Fields are correct High Five");
    }
    else {
        form.reportValidity();
    }
})

