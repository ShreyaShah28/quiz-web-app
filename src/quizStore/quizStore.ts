import { defineStore } from 'pinia'
import quizStore from '../dataStore/QuizData.json'

export const useQuizStore = defineStore('quiz', {

  state: () => ({
    currentQuestionIndex: 0,
    complimentIndex: 0,
    testCompleted: false,
    reviewAnswers:false,
    resultScore: 0
  }),
  getters: {
    // postDetailArray: (state) => {
    //   return state.users.map((user) => {
    //     return {
    //       ...user,
    //       photos: state.photos.find((photo, index) => index + 1 === user.id),
    //     }
    //   })
    // }
  },
  actions: {
    calculateResultScore() {
      quizStore.forEach((quiz: Object) => {
        if (quiz.answer === quiz.chosenAnswer) this.resultScore++
      })
      console.log(quizStore)
      console.log(this.resultScore)
      this.testCompleted = true
      this.setCompliments()
    },
    setCompliments() {
      const resultPercentage = (this.resultScore / quizStore.length) * 100
      if (resultPercentage >= 0 && resultPercentage < 20) this.complimentIndex = 0
      else if (resultPercentage >= 20 && resultPercentage < 40) this.complimentIndex = 1
      else if (resultPercentage >= 40 && resultPercentage < 60) this.complimentIndex = 2
      else if (resultPercentage >= 60 && resultPercentage < 80) this.complimentIndex = 3
      else if (resultPercentage >= 80 && resultPercentage <= 100) this.complimentIndex = 4
    }
  }
})