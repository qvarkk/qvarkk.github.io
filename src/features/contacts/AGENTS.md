# AGENTS.md — «Контакты»

- `ContactsPage.jsx` рендерит `contacts.items` из YAML. Поля: `key`, `label`, `value`, `href`, `iconAlt`.
- `key` выбирает иконку из `ICONS`: `email` → `email.png`, `telegram` → `telegram.webp`, `github` → `github.png`, `location` → `location.png`.
- `mono: true` у чёрно-белых иконок (email, github, location) — в тёмной теме они инвертируются CSS-фильтром. Не убирать, иначе иконки пропадут на тёмном фоне.
- Если `href` задан — карточка становится ссылкой (`mailto:` или внешний URL в новой вкладке). Если `href: null` — обычный блок. Сейчас все четыре карточки — ссылки; город ведёт на Google Maps (`https://www.google.com/maps/search/surgut`).
- Контакты владельца: `ShumilovID@tutamail.com`, Telegram `@qvarkk`, GitHub `@qvarkk`, Россия, г. Сургут. Менять только по явному запросу владельца.
