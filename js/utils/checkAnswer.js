export function checkAnswer(currentQuestion, userAnswer) {
  const userAnswerArray = Array.isArray(userAnswer)
    ? userAnswer.map(Number)
    : [Number(userAnswer)];

  const correctAnswers = currentQuestion.options
    .filter((option) => option.correct === true)
    .map((option) => option.id);

  const selectedCorrectCount = userAnswerArray.filter((id) =>
    correctAnswers.includes(id),
  ).length;

  const isCorrect =
    userAnswerArray.length === correctAnswers.length &&
    userAnswerArray.every((id) => correctAnswers.includes(id));

  const isPartial =
    currentQuestion.type === "multiple" &&
    !isCorrect &&
    selectedCorrectCount > 0;

  const texts = currentQuestion.options.map((option) => ({
    id: option.id,
    message: option.message,
    isSuccess: option.correct,
  }));

  return { isCorrect, isPartial, texts };
}
