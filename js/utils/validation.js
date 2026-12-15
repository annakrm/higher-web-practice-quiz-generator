import { z } from "zod";

const optionSchema = z.object({
  id: z.number({ message: "ID варианта должен быть числом" }),
  text: z.string({ message: "Текст варианта должен быть строкой" }),
  correct: z.boolean({ message: "Поле correct должно быть true или false" }),
  message: z.string({ message: "Пояснение должно быть строкой" }),
});

const questionSchema = z.object({
  id: z.number({ message: "ID вопроса должен быть числом" }),
  text: z.string({ message: "Текст вопроса должен быть строкой" }),
  type: z.enum(["single", "multiple"], {
    message: "Тип вопроса должен быть 'single' или 'multiple'",
  }),
  options: z
    .array(optionSchema, { message: "Варианты ответа должны быть массивом" })
    .min(1, { message: "Добавьте хотя бы один вариант ответа" }),
});

const quizSchema = z.object({
  title: z.string({ message: "Название квиза должно быть строкой" }),
  description: z.string({ message: "Описание квиза должно быть строкой" }),
  questions: z
    .array(questionSchema, { message: "Вопросы должны быть массивом" })
    .min(1, { message: "Добавьте хотя бы один вопрос" }),
});

export function validateQuizJson(jsonString) {
  if (typeof jsonString !== "string" || !jsonString.trim()) {
    return { isValid: false, error: "Введите JSON" };
  }
  let parsed;

  try {
    parsed = JSON.parse(jsonString);
  } catch {
    return { isValid: false, error: "Некорректный формат JSON" };
  }

  const result = quizSchema.safeParse(parsed);

  if (!result.success) {
    return {
      isValid: false,
      error: result.error.issues[0].message || "Неверная структура квиза",
    };
  }

  return { isValid: true, data: result.data };
}
