export function syncQuestionInUrl(questionIndex) {
  const url = new URL(window.location.href);
  url.searchParams.set("question", String(questionIndex + 1));
  window.history.replaceState({}, "", url);
}

export function clearQuestionFromUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("question");
  window.history.replaceState({}, "", url);
}
