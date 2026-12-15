export function renderProgress({
  stepElement,
  progressBarElement,
  currentStep,
  totalQuestions,
}) {
  const percent = Math.round((currentStep / totalQuestions) * 100);
  stepElement.textContent = `Вопрос ${currentStep} из ${totalQuestions}`;

  progressBarElement.style.setProperty("--progress", `${percent}%`);
  progressBarElement.setAttribute("aria-valuenow", String(percent));
}
