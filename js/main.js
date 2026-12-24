import { getUpcomingGymClasses } from "./api.js";
import { renderGymClasses, renderStatus } from "./render.js";

async function showUpcomingGymClasses() {
    renderStatus("Loading classes…");
    try {
        const gymClasses = await getUpcomingGymClasses();
        renderGymClasses(gymClasses);
    } catch (error) {
        renderStatus("Could not load the classes. Please try again later.");
        console.error(error);
    }
}

showUpcomingGymClasses();