<script setup lang="ts">
import QuestionCard from './components/QuestionCard.vue'
import ResultScoreCard from './components/ResultScoreCard.vue'
import AnswersReviewPage from './components/AnswersReviewPage.vue'
import { useQuizStore } from './quizStore/quizStore'

const quizStore = useQuizStore()
</script>

<template>
  <div
    class="flex justify-center items-center min-h-screen w-screen bg-linear-to-r from-yellow-200 via-pink-200 to-blue-200"
  >
    <div
      v-if="!quizStore.testCompleted"
      class="bg-pink-100 w-full sm:w-3/4 md-w-1/2 xl:w-1/2 h-full sm:h-3/4 rounded-4xl overflow-hidden"
    >
      <QuestionCard />
    </div>
    <div v-else class="w-screen">
      <ResultScoreCard v-if="!quizStore.reviewAnswers" />
      <AnswersReviewPage v-else />
    </div>
  </div>
</template>
