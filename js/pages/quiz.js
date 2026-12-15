import { getQuiz } from "../utils/storage.js";
import { renderResult } from "../components/result.js";
import {
  syncQuestionInUrl,
  clearQuestionFromUrl,
} from "../utils/questionUrl.js";
import {
  clearFeedback,
  showPartialFeedback,
  revealAnswerFeedback,
} from "../components/answerFeedback.js";
import { checkAnswer } from "../utils/checkAnswer.js";
import { renderQuestion } from "../components/question.js";
import { renderProgress } from "../components/progress.js";
import "../components/header.js";

const quizForm = document.querySelector(".quiz__form");
const quizTitle = document.querySelector(".quiz__title");
const quizDescription = document.querySelector(".quiz__description");
const quizStepText = document.querySelector(".quiz__step");
const progressBar = document.querySelector(".progress-bar");
const quizSlot = document.querySelector(".quiz__question-slot");
const actionButton = document.querySelector(".quiz__actions .button");
const quizFeedback = document.querySelector(".quiz__feedback");

let currentQuiz = {};
let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false;

function goToQuizzesList() {
  window.location.href = "./quizzes.html";
}

// Загружает тест по ID из URL, восстанавливает вопрос, отрисовывает первый экран
async function initQuizPage() {
  updateButtonState();
  const params = new URLSearchParams(window.location.search);
  const quizId = params.get("id");

  if (!quizId) {
    goToQuizzesList();
    return;
  }

  try {
    currentQuiz = await getQuiz(quizId);
  } catch (error) {
    console.error(error);
    goToQuizzesList();
    return;
  }

  if (!currentQuiz || !currentQuiz.questions?.length) {
    goToQuizzesList();
    return;
  }

  const questionParam = Number(params.get("question"));
  if (
    Number.isInteger(questionParam) &&
    questionParam >= 1 &&
    questionParam <= currentQuiz.questions.length
  ) {
    currentQuestionIndex = questionParam - 1;
  } else {
    currentQuestionIndex = 0;
    syncQuestionInUrl(currentQuestionIndex);
  }

  quizTitle.textContent = currentQuiz.title;
  quizDescription.textContent = currentQuiz.description;

  renderQuestion(currentQuiz.questions[currentQuestionIndex], quizSlot);
  updateButtonState();
  renderProgress({
    stepElement: quizStepText,
    progressBarElement: progressBar,
    currentStep: currentQuestionIndex + 1,
    totalQuestions: currentQuiz.questions.length,
  });
}

// Блокирует или разблокирует кнопку действия
function updateButtonState() {
  actionButton.disabled =
    !isAnswered && !quizSlot.querySelector("input:checked");
}

quizSlot.addEventListener("change", updateButtonState);

// Переключает интерфейс на вопрос с указанным индексом, сбрасывает состояние ответа
function openQuestion(index) {
  currentQuestionIndex = index;
  isAnswered = false;
  actionButton.type = "submit";
  actionButton.textContent = "Ответить";
  clearFeedback(quizFeedback);
  syncQuestionInUrl(currentQuestionIndex);
  renderQuestion(currentQuiz.questions[currentQuestionIndex], quizSlot);
  updateButtonState();
  renderProgress({
    stepElement: quizStepText,
    progressBarElement: progressBar,
    currentStep: currentQuestionIndex + 1,
    totalQuestions: currentQuiz.questions.length,
  });
}

// Проверяет выбранный ответ, начисляет балл, переводит кнопку к следующему шагу
function submitAnswer() {
  const currentQuestion = currentQuiz.questions[currentQuestionIndex];
  const checkedInputs = [...quizSlot.querySelectorAll("input:checked")];
  if (checkedInputs.length === 0) {
    return;
  }

  const userAnswer =
    currentQuestion.type === "single"
      ? checkedInputs[0].value
      : checkedInputs.map((input) => input.value);

  const result = checkAnswer(currentQuestion, userAnswer);

  if (result.isCorrect) {
    score += 1;
  }

  if (result.isPartial) {
    showPartialFeedback(quizFeedback);
  }

  revealAnswerFeedback(quizSlot, result);

  isAnswered = true;
  updateButtonState();
  actionButton.type = "button";
  actionButton.textContent =
    currentQuestionIndex === currentQuiz.questions.length - 1
      ? "Завершить тест"
      : "Следующий вопрос";
}

// Обрабатывает отправку формы, запускает проверку
function handleFormSubmit(event) {
  event.preventDefault();
  if (!isAnswered) {
    submitAnswer();
  }
}

// Переключает на следующий вопрос
function handleNextClick() {
  if (!isAnswered) return;

  currentQuestionIndex += 1;

  if (currentQuestionIndex < currentQuiz.questions.length) {
    openQuestion(currentQuestionIndex);
    return;
  }

  clearQuestionFromUrl();
  clearFeedback(quizFeedback);
  renderResult({
    score,
    totalQuestions: currentQuiz.questions.length,
    onRetry: () => {
      score = 0;
      openQuestion(0);
    },
  });
}

quizForm.addEventListener("submit", handleFormSubmit);
actionButton.addEventListener("click", handleNextClick);

initQuizPage();
