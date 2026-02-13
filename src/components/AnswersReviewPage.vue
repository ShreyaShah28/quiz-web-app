<script lang="ts" setup>
import quizStore from '../dataStore/QuizData.json'
</script>
<template>
  {{ console.log('from answers review page') }}
  <div class="p-10">
    <div v-for="(quiz, index) in quizStore" :key="quiz.question" class="p-3">
      <div class="rounded-2xl h-auto bg-pink-100 p-10 text-2xl">
        <p>{{ index + 1 }}. {{ quiz.question }}</p>
        <p class="font-normal text-lg">Correct Answer: {{ quiz.answer }}</p>
        <p class="font-normal text-lg">Your Answer: {{ quiz.chosenAnswer }}</p>
        <span v-if="quiz.answer === quiz.chosenAnswer">✅</span>
        <span v-else>❌</span>
      </div>
    </div>
  </div>
</template>
