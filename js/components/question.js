const singleQuestionTemplate = document.getElementById(
  "single-question-template",
);
const multipleQuestionTemplate = document.getElementById(
  "multiple-question-template",
);
const radioOptionTemplate = document.getElementById("option-template");
const checkboxOptionTemplate = document.getElementById(
  "checkbox-option-template",
);

export function renderQuestion(question, container) {
  const isSingle = question.type === "single";
  const questionTemplate = isSingle
    ? singleQuestionTemplate
    : multipleQuestionTemplate;
  const optionTemplate = isSingle
    ? radioOptionTemplate
    : checkboxOptionTemplate;

  const questionClone = questionTemplate.content.cloneNode(true);
  questionClone.querySelector(".question__text").textContent = question.text;

  const optionsContainer = questionClone.querySelector(".question__options");

  question.options.forEach((option) => {
    const optionClone = optionTemplate.content.cloneNode(true);
    const input = optionClone.querySelector("input");
    const optionText = optionClone.querySelector(".option__text");

    input.value = option.id;
    optionText.textContent = option.text;

    optionsContainer.append(optionClone);
  });

  container.replaceChildren();
  container.append(questionClone);
}
