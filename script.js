```javascript
const loadButton = document.getElementById("loadDataBtn");
const loader = document.getElementById("loader");
const emptyState = document.getElementById("emptyState");

const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

function loadTheaterData() {
    loader.classList.remove("hidden");
    emptyState.classList.add("hidden");

    setTimeout(() => {
        loader.classList.add("hidden");
        emptyState.classList.remove("hidden");

        console.log("[Analytics] User interacted with Static Landing Page");
    }, 2000);
}

loadButton.addEventListener("click", loadTheaterData);

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    clearErrors();

    let isValid = true;

    if (nameInput.value.trim() === "") {
        showError(nameInput, "Please enter your name.");
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, "Enter a valid email address.");
        isValid = false;
    }

    if (messageInput.value.trim() === "") {
        showError(messageInput, "Message cannot be empty.");
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    const userData = {
        name: sanitize(nameInput.value),
        email: sanitize(emailInput.value),
        message: sanitize(messageInput.value)
    };

    console.log("Form Data");
    console.log(userData);

    console.log("[Analytics] User interacted with Static Landing Page");

    alert("Form submitted successfully!");

    contactForm.reset();
});

function showError(inputElement, message) {
    inputElement.classList.add("error");

    const errorText =
        inputElement.parentElement.querySelector(".error-message");

    errorText.textContent = message;
}

function clearErrors() {
    const fields = [nameInput, emailInput, messageInput];

    fields.forEach(function (field) {
        field.classList.remove("error");

        const errorText =
            field.parentElement.querySelector(".error-message");

        errorText.textContent = "";
    });
}

function sanitize(value) {
    const temp = document.createElement("div");

    temp.textContent = value;

    return temp.innerHTML;
}

loadButton.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        loadTheaterData();
    }
});
```
