const quizSection = document.querySelector(".quiz");
const resultSlot = document.querySelector(".quiz__result-slot");
const actionButton = document.querySelector(".quiz__actions .button");
const resultOptionTemplate = document.getElementById("result-template");

function getResultContent(score, totalQuestions) {
  const percentage = Math.round((score / totalQuestions) * 100);

  if (score === totalQuestions) {
    return {
      title: "Тест завершён!",
      subtitle: "Вы ответили правильно на все вопросы 🎉",
      description:
        "Ваши знания на высоте — вы уверенно разбираетесь в материале!",
    };
  }

  if (percentage >= 60) {
    return {
      title: "Хороший результат!",
      subtitle: `Вы ответили правильно на ${score} из ${totalQuestions} вопросов`,
      description:
        "Отличная попытка! Вы хорошо понимаете тему, но некоторые моменты стоит освежить. Пройдите тест ещё раз, чтобы закрепить знания.",
    };
  }

  return {
    title: "Не расстраивайтесь!",
    subtitle: `Вы ответили правильно только на ${score} из ${totalQuestions} вопросов`,
    description:
      "Не переживайте — ошибки это часть обучения. Попробуйте пройти тест снова, чтобы закрепить материал и улучшить результат.",
  };
}

export function renderResult({ score, totalQuestions, onRetry }) {
  resultSlot.replaceChildren();
  actionButton.classList.add("button--hidden");
  quizSection.classList.add("quiz--hidden");

  const { title, subtitle, description } = getResultContent(
    score,
    totalQuestions,
  );

  const resultClone = resultOptionTemplate.content.cloneNode(true);
  resultClone.querySelector(".result__title").textContent = title;
  resultClone.querySelector(".result__subtitle").textContent = subtitle;
  resultClone.querySelector(".result__description").textContent = description;

  const retryQuizButton = resultClone.querySelector(".button--secondary");

  retryQuizButton.addEventListener("click", () => {
    resultSlot.replaceChildren();
    actionButton.classList.remove("button--hidden");
    actionButton.textContent = "Ответить";
    quizSection.classList.remove("quiz--hidden");
    onRetry();
  });

  resultSlot.append(resultClone);
}
