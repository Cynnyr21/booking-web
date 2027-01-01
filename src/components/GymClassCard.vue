<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import type { GymClass } from '@/api/gymClasses'

const props = defineProps<{ gymClass: GymClass }>()

const emit = defineEmits<{
  book: [classId: string, email: string]
  cancel: [classId: string, email: string]
}>()

const email = ref('')
const emailInput = useTemplateRef<HTMLInputElement>('emailInput')

function formatStartTime(startTime: string): string {
  return new Date(startTime).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' })
}

function handleBook() {
  emit('book', props.gymClass.id, email.value)
}

function handleCancel() {
  if (!emailInput.value?.reportValidity()) {
    return
  }
  emit('cancel', props.gymClass.id, email.value)
}
</script>

<template>
  <li class="gym-class-card">
    {{ gymClass.classType.name }} with {{ gymClass.coach }} · {{ gymClass.room }} · {{ formatStartTime(gymClass.startTime) }} ·
    {{ gymClass.spotsLeft }} {{ gymClass.spotsLeft === 1 ? 'spot' : 'spots' }} left
    <form class="booking-form" @submit.prevent="handleBook">
      <input ref="emailInput" v-model="email" type="email" placeholder="Your email" required />
      <button type="submit">Book</button>
      <button class="cancel-button" type="button" @click="handleCancel">Cancel booking</button>
    </form>
  </li>
</template>

<style scoped></style>
