const gymClassList = document.getElementById("classes");
const statusMessage = document.getElementById("status");

export function renderStatus(message) {
    statusMessage.textContent = message;
}

export function renderGymClasses(gymClasses, onBook) {
    renderStatus(gymClasses.length === 0 ? "No upcoming classes." : "");
    gymClassList.replaceChildren(...gymClasses.map((gymClass) => createGymClassItem(gymClass, onBook)));
}

function createGymClassItem(gymClass, onBook) {
    const gymClassItem = document.createElement("li");
    gymClassItem.textContent =
        `${gymClass.name} with ${gymClass.coach} · ${formatStartTime(gymClass.startTime)} · ${gymClass.spotsLeft} spots left`;

    const bookForm = createBookForm(gymClass, onBook);
    gymClassItem.append(bookForm);

    return gymClassItem;
}

function createBookForm(gymClass, onBook) {
    const emailInput = document.createElement("input");
    emailInput.type = "email";
    emailInput.placeholder = "Your email";
    emailInput.required = true;

    const bookButton = document.createElement("button");
    bookButton.type = "submit";
    bookButton.textContent = "Book";

    const bookForm = document.createElement("form");
    bookForm.append(emailInput, bookButton);
    bookForm.addEventListener("submit", (event) => {
        event.preventDefault();
        onBook(gymClass.id, emailInput.value);
    });

    return bookForm;
}

function formatStartTime(startTime) {
    return new Date(startTime).toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" });
}