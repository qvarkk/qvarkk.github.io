import blazor from '../../assets/images/blazor.png';
import csharp from '../../assets/images/csharp.webp';
import postgresql from '../../assets/images/postgresql.svg';

const ICONS = [
  { src: blazor, altKey: 'blazor' },
  { src: csharp, altKey: 'csharp' },
  { src: postgresql, altKey: 'postgresql' },
];

export default function ExperiencePage({ text }) {
  return (
    <section className="page experience-page">
      <header className="page-head">
        <p className="eyebrow">{text.eyebrow}</p>
        <h1 className="page-title">{text.title}</h1>
      </header>

      <article className="experience-card card">
        <div className="experience-icons">
          {ICONS.map(({ src, altKey }) => (
            <img key={altKey} src={src} alt={text.imageAlts[altKey]} />
          ))}
        </div>

        <div className="experience-body">
          <div className="experience-meta">
            <h2 className="experience-role">{text.role}</h2>
            <p className="experience-company">{text.company}</p>
            <p className="experience-period">{text.period}</p>
          </div>

          <p className="experience-text">{text.summary}</p>

          <div className="experience-stack">
            <h3 className="stack-title">{text.stackTitle}</h3>
            <ul className="chip-list" aria-label={text.stackTitle}>
              {text.stack.map((item) => (
                <li className="chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </section>
  );
}
