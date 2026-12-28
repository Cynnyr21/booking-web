<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  bookGymClass,
  cancelGymClassBooking,
  getUpcomingGymClasses,
  type GymClass,
} from '@/api/gymClasses'
import GymClassCard from '@/components/GymClassCard.vue'

const BOOKING_ERROR_MESSAGES: Record<string, string> = {
  CLASS_FULL: 'No spots left in this class.',
  ALREADY_BOOKED: 'You already booked this class.',
  CLASS_ALREADY_STARTED: 'This class has already started.',
  CLASS_NOT_FOUND: 'This class no longer exists.',
  INVALID_REQUEST: 'Please enter a valid email.',
}

const CANCELLATION_ERROR_MESSAGES: Record<string, string> = {
  CLASS_NOT_FOUND: 'No booking found for this email.',
  INVALID_REQUEST: 'Please enter a valid email.',
}

const gymClasses = ref<GymClass[]>([])
const statusMessage = ref('Loading classes...')

async function showUpcomingGymClasses() {
  try {
    gymClasses.value = await getUpcomingGymClasses()
    statusMessage.value = gymClasses.value.length === 0 ? 'No upcoming classes.' : ''
  } catch {
    statusMessage.value = 'Could not load classes. Please try again later.'
  }
}

async function handleBooking(classId: string, email: string) {
  try {
    await bookGymClass(classId, email)
    await showUpcomingGymClasses()
    statusMessage.value = 'Booking confirmed!'
  } catch (error) {
    const errorCode = error instanceof Error ? error.message : ''
    statusMessage.value = BOOKING_ERROR_MESSAGES[errorCode] ?? 'Booking failed. Please try again.'
  }
}

async function handleCancellation(classId: string, email: string) {
  try {
    await cancelGymClassBooking(classId, email)
    await showUpcomingGymClasses()
    statusMessage.value = 'Booking cancelled.'
  } catch (error) {
    const errorCode = error instanceof Error ? error.message : ''
    statusMessage.value =
      CANCELLATION_ERROR_MESSAGES[errorCode] ?? 'Cancellation failed. Please try again.'
  }
}

onMounted(showUpcomingGymClasses)
</script>

<template>
  <p class="status">{{ statusMessage }}</p>
  <ul class="gym-class-list">
    <GymClassCard
      v-for="gymClass in gymClasses"
      :key="gymClass.id"
      :gym-class="gymClass"
      @book="handleBooking"
      @cancel="handleCancellation"
    />
  </ul>
</template>
