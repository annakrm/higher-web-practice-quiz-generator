import { getAllQuizzes } from "../utils/storage.js";
import "../components/header.js";

const quizzesContainer = document.querySelector(".quizzes__container");
const quizzesList = document.querySelector(".quizzes__list");
const quizCardTemplate = document.getElementById("quiz-card-template");
const emptyState = document.querySelector(".empty-state");

function toggleEmptyState(isEmpty) {
  quizzesContainer.classList.toggle("quizzes__container--hidden", isEmpty);
  emptyState.classList.toggle("empty-state--hidden", !isEmpty);
}

function createQuizCard(quiz) {
  const cardClone = quizCardTemplate.content.cloneNode(true);

  cardClone.querySelector(".card__title").textContent = quiz.title;
  cardClone.querySelector(".card__description").textContent = quiz.description;
  cardClone.querySelector(".card__count").textContent =
    `${quiz.questions.length} вопросов`;
  cardClone.querySelector(".card__link").href =
    `./quiz.html?id=${encodeURIComponent(quiz.id)}`;

  return cardClone;
}

function renderQuizzes(quizzes) {
  quizzesList.replaceChildren();

  if (quizzes.length === 0) {
    toggleEmptyState(true);
    return;
  }

  toggleEmptyState(false);

  const cards = quizzes.map((quiz) => createQuizCard(quiz));
  quizzesList.replaceChildren(...cards);
}

async function initQuizzesPage() {
  try {
    const quizzes = await getAllQuizzes();
    renderQuizzes(quizzes);
  } catch (error) {
    console.error(error);
    toggleEmptyState(true);
  }
}

initQuizzesPage();
