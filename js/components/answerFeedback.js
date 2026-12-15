export function clearFeedback(feedbackElement) {
  feedbackElement.classList.add("quiz__feedback--hidden");
  feedbackElement.textContent = "";
}

export function showPartialFeedback(feedbackElement) {
  feedbackElement.textContent =
    "Часть ответов верна, но выбраны не все правильные варианты.";
  feedbackElement.classList.remove("quiz__feedback--hidden");
}

export function revealAnswerFeedback(container, result) {
  container.querySelectorAll(".option").forEach((optionElement) => {
    const input = optionElement.querySelector("input");

    input.disabled = true;

    const optionInfo = result.texts.find(
      (item) => item.id === Number(input.value),
    );
    if (!optionInfo) {
      return;
    }

    if (optionInfo.isSuccess) {
      optionElement.classList.add("option--correct");
    } else if (input.checked) {
      optionElement.classList.add("option--incorrect");
    } else {
      optionElement.classList.add("option--neutral");
    }

    const explanationEl = optionElement.nextElementSibling;
    if (
      !optionElement.classList.contains("option--neutral") &&
      explanationEl?.classList.contains("option__explanation") &&
      optionInfo.message
    ) {
      explanationEl.textContent = optionInfo.message;
      explanationEl.classList.remove("option__explanation--hidden");
    }
  });
}
