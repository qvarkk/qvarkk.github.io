import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import LanguageToggle from './components/LanguageToggle.jsx';
import AboutPage from './features/about/AboutPage.jsx';
import ExperiencePage from './features/experience/ExperiencePage.jsx';
import ProjectsPage from './features/projects/ProjectsPage.jsx';
import ContactsPage from './features/contacts/ContactsPage.jsx';
import { useTheme } from './hooks/useTheme.js';
import { useLanguage } from './hooks/useLanguage.js';

const TABS = ['about', 'experience', 'projects', 'contacts'];

function readTabFromHash() {
  const hash = window.location.hash.replace(/^#/, '');
  return TABS.includes(hash) ? hash : 'about';
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState(readTabFromHash);
  const headerRef = useRef(null);

  const selectTab = useCallback((tab) => {
    if (!TABS.includes(tab)) return;
    setActiveTab(tab);
    window.history.replaceState(null, '', `#${tab}`);
    window.scrollTo(0, 0);
  }, []);

  // Пользователь может сам поменять hash в адресной строке.
  useEffect(() => {
    const onHashChange = () => setActiveTab(readTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Высота фиксированной шапки нужна странице «Обо мне»,
  // чтобы слайды занимали ровно оставшуюся высоту экрана.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;

    const update = () => {
      document.documentElement.style.setProperty(
        '--header-height',
        `${header.offsetHeight}px`,
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    window.addEventListener('resize', update);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const pages = {
    about: <AboutPage text={t.about} />,
    experience: <ExperiencePage text={t.experience} />,
    projects: <ProjectsPage text={t.projects} />,
    contacts: <ContactsPage text={t.contacts} />,
  };

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <div className="header-inner">
          <button type="button" className="brand" onClick={() => selectTab('about')}>
            {t.brand.name}
          </button>
          <div className="header-nav">
            <Navbar items={t.nav} activeTab={activeTab} onChange={selectTab} />
          </div>
          <div className="header-actions">
            <LanguageToggle lang={lang} onChange={setLang} labels={t.language} />
            <ThemeToggle theme={theme} onToggle={toggleTheme} labels={t.theme} />
          </div>
        </div>
      </header>

      <main className="main">
        <div className="tab-panel" key={activeTab}>
          {pages[activeTab]}
        </div>
      </main>
    </>
  );
}
