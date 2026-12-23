const gymClassList = document.getElementById("classes");
const statusMessage = document.getElementById("status");

export function renderStatus(message) {
    statusMessage.textContent = message;
}

export function renderGymClasses(gymClasses) {
    renderStatus(gymClasses.length === 0 ? "No upcoming classes." : "");
    gymClassList.replaceChildren(...gymClasses.map(createGymClassItem));
}

function createGymClassItem(gymClass) {
    const gymClassItem = document.createElement("li");
    gymClassItem.textContent =
        `${gymClass.name} with ${gymClass.coach} · ${formatStartTime(gymClass.startTime)} · ${gymClass.spotsLeft} spots left`;
    return gymClassItem;
}

function formatStartTime(startTime) {
    return new Date(startTime).toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" });
}