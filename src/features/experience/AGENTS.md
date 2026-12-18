# AGENTS.md — «Опыт работы»

- `ExperiencePage.jsx` получает `t.experience` из YAML. Основные поля: `eyebrow`, `title`, `role`, `company`, `period`, `summary`, `stackTitle`, `stack`, `imageAlts`.
- `summary` — один абзац на 3–4 предложения о текущей работе; максимум фактов из трекера, без выдуманных метрик и достижений.
- Слева от текста — вертикальный ряд логотипов: `blazor.png`, `csharp.webp`, `postgresql.svg` (массив `ICONS` в компоненте). Alt-тексты — в `experience.imageAlts`.
- Технологии для чипов — в `experience.stack` (YAML-список). Новый стек добавлять и в `ru.yml`, и в `en.yml`.
- Стили — секция «Опыт работы» в `src/styles.css`; на мобильных иконки остаются вертикальным рядом слева, но уменьшаются.
