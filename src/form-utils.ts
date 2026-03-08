export type FormState = {
  name: string;
  phone: string;
  email: string;
  consent: boolean;
};

export type FormErrors = Partial<Record<keyof FormState, string>>;

export function formatPhoneValue(input: string) {
  let digits = input.replace(/\D/g, "");

  if (digits.startsWith("8")) {
    digits = `7${digits.slice(1)}`;
  }

  if (!digits.startsWith("7") && digits.length === 10) {
    digits = `7${digits}`;
  }

  digits = digits.slice(0, 11);

  if (!digits.length) {
    return "";
  }

  const parts = digits.slice(1);
  let formatted = "+7";

  if (parts.length > 0) {
    formatted += ` (${parts.slice(0, 3)}`;
  }

  if (parts.length >= 3) {
    formatted += ")";
  }

  if (parts.length > 3) {
    formatted += ` ${parts.slice(3, 6)}`;
  }

  if (parts.length > 6) {
    formatted += `-${parts.slice(6, 8)}`;
  }

  if (parts.length > 8) {
    formatted += `-${parts.slice(8, 10)}`;
  }

  return formatted;
}

export function isValidPhone(input: string) {
  return input.replace(/\D/g, "").length === 11;
}

export function getFormErrors(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Введите имя, чтобы мы могли обратиться к вам корректно.";
  }

  if (!isValidPhone(form.phone)) {
    errors.phone = "Укажите номер телефона в формате +7 (___) ___-__-__.";
  }

  if (form.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(form.email)) {
    errors.email = "Проверьте адрес email или оставьте поле пустым.";
  }

  if (!form.consent) {
    errors.consent = "Нужно согласие на обработку данных для обратной связи.";
  }

  return errors;
}
