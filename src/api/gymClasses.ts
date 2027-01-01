export interface GymClassTypeSummary {
  id: string
  name: string
  level: string
  durationMinutes: number
}

export interface GymClass {
  id: string
  classType: GymClassTypeSummary
  coach: string
  room: string
  startTime: string
  capacity: number
  spotsLeft: number
}

interface ApiError {
  error: string
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export async function getUpcomingGymClasses(): Promise<GymClass[]> {
  const response = await fetch(`${API_BASE_URL}/classes`)
  if (!response.ok) {
    throw new Error(`Failed to load classes: ${response.status}`)
  }
  return await response.json()
}

export async function bookGymClass(classId: string, email: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/classes/${classId}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  })
  if (!response.ok) {
    const apiError: ApiError = await response.json()
    throw new Error(apiError.error)
  }
}

export async function cancelGymClassBooking(classId: string, email: string): Promise<void> {
  const encodedEmail = encodeURIComponent(email)
  const response = await fetch(`${API_BASE_URL}/classes/${classId}/bookings/${encodedEmail}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    const apiError: ApiError = await response.json()
    throw new Error(apiError.error)
  }
}
