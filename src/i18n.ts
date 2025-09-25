import i18n from "i18next";
import Backend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";
import { localStorageService } from "./utils/localStorage";

// Получаем сохранённый язык из localStorage или используем 'ru' по умолчанию
const savedLanguage = localStorageService.getFromLocalStorage("locale") || "ru";

i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    lng: savedLanguage, // Инициализируем язык из localStorage
    fallbackLng: "ru", // Язык по умолчанию
    // debug: true, // Можно включить для отладки
    interpolation: {
      escapeValue: false, // React уже защищает от XSS
    },
  });

export default i18n;
