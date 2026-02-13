<script setup lang="ts">
import { computed } from 'vue'
import questionsData from '../dataStore/QuizData.json'
import { useQuizStore } from '../quizStore/quizStore'

const quizStore = useQuizStore()
const currentQuestion = computed(() => questionsData[quizStore.currentQuestionIndex])
const progressRatio = computed(
  () => (quizStore.currentQuestionIndex / questionsData.length) * 100
)

function optionButtonClick(option: string) {
  currentQuestion.value.chosenAnswer = option
  nextButtonFunction()
}
function nextButtonFunction() {
  if (quizStore.currentQuestionIndex === 9) {
    console.log(questionsData)
    quizStore.calculateResultScore()
  } else {
    quizStore.currentQuestionIndex++
  }
}
</script>

<template>
  <div
    class="flex flex-col items-center w-full h-2/9 text-5xl bg-linear-to-t from-yellow-100 via-pink-200 to-blue-200 p-5"
  >
    <p class="p-4">Vue.js Quiz</p>
    <div class="rounded-full overflow-hidden w-40 h-4">
      <progress :value="progressRatio" max="100" class="bg-green-400 w-40"></progress>
    </div>
    <p class="font-light font-sans text-sm">{{ progressRatio }}% complete</p>
  </div>
  <div class="flex flex-col h-7/9 justify-between w-full p-2">
    <p class="text-4xl p-2 font-serif">
      {{ quizStore.currentQuestionIndex + 1 }}.
      {{ questionsData[quizStore.currentQuestionIndex]?.question }}
    </p>
    <div class="">
      <div
        v-for="option in currentQuestion.options"
        :key="option"
        class="flex justify-center"
      >
        <button
          @click="optionButtonClick(option)"
          class="w-11/12 p-2 pl-5 text-2xl text-left bg-white rounded-full m-2"
        >
          {{ option }}
        </button>
      </div>
    </div>
    <div class="flex justify-between w-full text-3xl p-5">
      <button
        :disabled="quizStore.currentQuestionIndex === 0"
        @click="quizStore.currentQuestionIndex--"
      >
        ⏮️Prev
      </button>
      <button @click="nextButtonFunction">Next⏭️</button>
    </div>
  </div>
</template>
