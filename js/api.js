const API_BASE_URL = "http://localhost:8080";

export async function getUpcomingGymClasses() {
    const response = await fetch(`${API_BASE_URL}/classes`);
    if (!response.ok) {
        throw new Error(`Failed to load classes: ${response.status}`);
    }
    return await response.json();
}