<script lang="ts" setup>
import questionsData from '../dataStore/QuizData.json'
import complimentsData from '../dataStore/complimentsData.json'
import { useQuizStore } from '../quizStore/quizStore'

const quizStore = useQuizStore()
</script>
<template>
  <div class="flex flex-row justify-center mt-[10%]">
    <div
      class="flex flex-col justify-between bg-linear-to-b from-purple-500 to-indigo-700 text-white w-sm rounded-4xl overflow-hidden"
    >
      <div class="flex flex-col justify-center items-center h-1/2">
        <p class="text-2xl p-6">Your Result</p>
        <div
          class="flex flex-col justify-center items-center rounded-full w-50 h-50 bg-blue-500"
        >
          <p class="text-7xl">{{ quizStore.resultScore }}</p>
          <p class="text-xl font-light">of {{ questionsData.length }}</p>
        </div>
      </div>
      <p class="text-center p-4 text-4xl font-sans">
        {{ complimentsData[quizStore.complimentIndex][0] }}
      </p>
      <p class="text-center text-xl p-5">
        {{ complimentsData[quizStore.complimentIndex][1] }}
      </p>
      <div class="flex justify-center p-5">
        <button
          class="bg-white/35 rounded-full text-2xl p-2 w-11/12 text-center"
          @click="quizStore.reviewAnswers = true"
        >
          Review Question Answers
        </button>
      </div>
    </div>
  </div>
</template>
