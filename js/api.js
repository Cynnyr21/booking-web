const API_BASE_URL = window.location.hostname === "localhost"
    ? "http://localhost:8080"
    : "https://booking-api.salmonplant-04e74790.northcentralus.azurecontainerapps.io";

export async function getUpcomingGymClasses() {
    const response = await fetch(`${API_BASE_URL}/classes`);
    if (!response.ok) {
        throw new Error(`Failed to load classes: ${response.status}`);
    }
    return await response.json();
}

export async function bookGymClass(classId, email) {
    const response = await fetch(`${API_BASE_URL}/classes/${classId}/bookings`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email})
    });

    if (!response.ok) {
        const apiError = await response.json();
        throw new Error(apiError.error);
    }
}

export async function cancelGymClassBooking(classId, email) {
    const encodedEmail = encodeURIComponent(email);
    const response = await fetch(`${API_BASE_URL}/classes/${classId}/bookings/${encodedEmail}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        const apiError = await response.json();
        throw new Error(apiError.error);
    }
}