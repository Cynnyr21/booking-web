import {getUpcomingGymClasses, bookGymClass, cancelGymClassBooking} from "./api.js";
import {renderGymClasses, renderStatus} from "./render.js";

const BOOKING_ERROR_MESSAGES = {
    CLASS_FULL: "No spots left in this class.",
    ALREADY_BOOKED: "You already booked this class.",
    CLASS_ALREADY_STARTED: "This class has already started.",
    CLASS_NOT_FOUND: "Gym class not found.",
    INVALID_REQUEST: "Please enter a valid email address."
};

const CANCELLATION_ERROR_MESSAGES = {
    CLASS_NOT_FOUND: "Gym class not found.",
    INVALID_REQUEST: "Please enter a valid email address."
};

async function showUpcomingGymClasses() {
    renderStatus("Loading classes…");
    try {
        const gymClasses = await getUpcomingGymClasses();
        renderGymClasses(gymClasses, handleBooking, handleCancellation);
    } catch (error) {
        renderStatus("Could not load the classes. Please try again later.");
        console.error(error);
    }
}

async function handleBooking(classId, email) {
    try {
        await bookGymClass(classId, email);
        await showUpcomingGymClasses();
        renderStatus("Gym class booked!");
    } catch (error) {
        renderStatus(BOOKING_ERROR_MESSAGES[error.message] ?? "Could not book the gym class. Please try again.");
    }
}

async function handleCancellation(classId, email) {
    try {
        await cancelGymClassBooking(classId, email);
        await showUpcomingGymClasses();
        renderStatus("Gym class booking cancelled!");
    } catch (error) {
        renderStatus(CANCELLATION_ERROR_MESSAGES[error.message] ?? "Could not cancel the gym class booking. Please try again.");
    }
}

await showUpcomingGymClasses();