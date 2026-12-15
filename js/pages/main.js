import { validateQuizJson } from "../utils/validation.js";
import { saveQuiz } from "../utils/storage.js";
import { showToast, hideToast } from "../components/toast.js";
import "../components/header.js";

const form = document.querySelector(".uploader__form");
const textarea = document.querySelector(".uploader__textarea");
const submitButton = form.querySelector("button");

async function handleCreateQuiz(event) {
  event.preventDefault();
  hideToast();
  textarea.classList.remove("uploader__textarea--error");
  submitButton.disabled = true;

  const rawJson = textarea.value;
  const validation = validateQuizJson(rawJson);

  if (!validation.isValid) {
    textarea.classList.add("uploader__textarea--error");
    showToast(validation.error);
    return;
  }

  try {
    await saveQuiz(validation.data);
    window.location.href = "./quizzes.html";
  } catch (error) {
    showToast(`Ошибка сохранения: ${error.message}`);
    submitButton.disabled = false;
  }
}

textarea.addEventListener("input", () => {
  textarea.classList.remove("uploader__textarea--error");
  submitButton.disabled = false;
});

form.addEventListener("submit", handleCreateQuiz);
