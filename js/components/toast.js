const toastElement = document.querySelector(".toast");
const titleElement = document.querySelector(".toast__title");
const retryButton = document.querySelector(".toast .button");
const textareaElement = document.querySelector("#quiz-json");

retryButton.addEventListener("click", () => {
  hideToast();
  textareaElement.focus();
});

export function showToast(message) {
  titleElement.textContent = `Ошибка: ${message}`;
  toastElement.classList.add("toast--visible");
}

export function hideToast() {
  toastElement.classList.remove("toast--visible");
}
