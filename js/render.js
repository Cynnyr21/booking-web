const gymClassList = document.getElementById("classes");
const statusMessage = document.getElementById("status");

export function renderStatus(message) {
    statusMessage.textContent = message;
}

export function renderGymClasses(gymClasses, onBook, onCancel) {
    renderStatus(gymClasses.length === 0 ? "No upcoming classes." : "");
    gymClassList.replaceChildren(...gymClasses.map((gymClass) => createGymClassItem(gymClass, onBook, onCancel)));
}

function createGymClassItem(gymClass, onBook, onCancel) {
    const gymClassItem = document.createElement("li");
    gymClassItem.className = "gym-class-card";
    gymClassItem.textContent =
        `${gymClass.name} with ${gymClass.coach} · ${formatStartTime(gymClass.startTime)} · ${gymClass.spotsLeft} spots left`;

    const bookForm = createBookForm(gymClass, onBook, onCancel);
    gymClassItem.append(bookForm);

    return gymClassItem;
}

function createBookForm(gymClass, onBook, onCancel) {
    const emailInput = document.createElement("input");
    emailInput.type = "email";
    emailInput.placeholder = "Your email";
    emailInput.required = true;

    const bookButton = document.createElement("button");
    bookButton.type = "submit";
    bookButton.textContent = "Book";

    const cancelButton = document.createElement("button");
    cancelButton.className = "cancel-button";
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel booking";
    cancelButton.addEventListener("click", () => {
        if (!emailInput.reportValidity()) {
            return;
        }
        onCancel(gymClass.id, emailInput.value);
    });

    const bookForm = document.createElement("form");
    bookForm.className = "booking-form";
    bookForm.append(emailInput, bookButton, cancelButton);
    bookForm.addEventListener("submit", (event) => {
        event.preventDefault();
        onBook(gymClass.id, emailInput.value);
    });

    return bookForm;
}

function formatStartTime(startTime) {
    return new Date(startTime).toLocaleString("en-CA", {dateStyle: "medium", timeStyle: "short"});
}