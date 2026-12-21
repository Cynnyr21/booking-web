const gymClassList = document.getElementById("classes");

async function getUpcomingGymClasses() {
    const response = await fetch("http://localhost:8080/classes");
    const gymClasses = await response.json();
    return gymClasses;
}

async function showUpcomingGymClasses() {
    const gymClasses = await getUpcomingGymClasses();
    for (const gymClass of gymClasses) {
        const gymClassItem = document.createElement("li");
        gymClassItem.textContent = `${gymClass.name} — ${gymClass.coach}`;
        gymClassList.append(gymClassItem);
    }
}

showUpcomingGymClasses();