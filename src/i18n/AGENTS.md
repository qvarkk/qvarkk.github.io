# AGENTS.md — i18n

- `locales/ru.yml` и `locales/en.yml` — единственный источник видимого текста. Структура ключей в файлах должна совпадать.
- `index.js` читает YAML через `?raw` и `js-yaml` и экспортирует `translations`, `LANGUAGES`, `DEFAULT_LANGUAGE`.
- Компонент `App.jsx` получает `t` из `useLanguage()` и передаёт нужный раздел пропом `text` (например, `t.about`).
- Язык хранится в `localStorage` под ключом `portfolio-lang`; при первом заходе определяется по `navigator.language`, иначе `ru`.
- Чтобы добавить язык: создайте `locales/<code>.yml`, добавьте код в `LANGUAGES`, добавьте подпись в `language` обоих YAML и кнопка появится сама (`LanguageToggle` строит кнопки из `LANGUAGES`).
- Не хардкодить строки в компонентах. Alt-тексты картинок тоже лежат в YAML (`imageAlt`, `imageAlts`, `iconAlt`).
- После правки YAML пересоберите проект — синтаксическая ошибка YAML сломает приложение.
