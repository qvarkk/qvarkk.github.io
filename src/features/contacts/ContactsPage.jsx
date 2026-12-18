import email from '../../assets/images/email.png';
import github from '../../assets/images/github.png';
import location from '../../assets/images/location.png';
import telegram from '../../assets/images/telegram.webp';

// mono: true — чёрно-белые иконки, которые в тёмной теме инвертируются.
const ICONS = {
  email: { src: email, mono: true },
  telegram: { src: telegram, mono: false },
  github: { src: github, mono: true },
  location: { src: location, mono: true },
};

export default function ContactsPage({ text }) {
  return (
    <section className="page contacts-page">
      <header className="page-head">
        <p className="eyebrow">{text.eyebrow}</p>
        <h1 className="page-title">{text.title}</h1>
        <p className="page-lead">{text.lead}</p>
      </header>

      <div className="contacts-grid">
        {text.items.map((item) => {
          const icon = ICONS[item.key];
          const isExternal = item.href?.startsWith('http');
          const content = (
            <>
              <span className={`contact-icon${icon.mono ? ' is-mono' : ''}`}>
                <img src={icon.src} alt={item.iconAlt} />
              </span>
              <span className="contact-copy">
                <span className="contact-label">{item.label}</span>
                <span className="contact-value">{item.value}</span>
              </span>
            </>
          );

          return item.href ? (
            <a
              key={item.key}
              className="contact-card card"
              href={item.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
            >
              {content}
            </a>
          ) : (
            <div key={item.key} className="contact-card card">
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
