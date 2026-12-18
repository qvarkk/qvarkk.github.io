import { LANGUAGES } from '../i18n/index.js';

export default function LanguageToggle({ lang, onChange, labels }) {
  return (
    <div className="language-toggle glass" role="group" aria-label={labels.label}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          className={`language-button${lang === code ? ' is-active' : ''}`}
          onClick={() => onChange(code)}
          aria-pressed={lang === code}
          title={labels[code]}
        >
          {labels[code]}
        </button>
      ))}
    </div>
  );
}
