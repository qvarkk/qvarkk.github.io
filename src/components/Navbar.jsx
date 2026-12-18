import { useLayoutEffect, useRef, useState } from 'react';

const TAB_ORDER = ['about', 'experience', 'projects', 'contacts'];

export default function Navbar({ items, activeTab, onChange }) {
  const listRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const update = () => {
      const active = list.querySelector(`[data-tab="${activeTab}"]`);
      if (!active) return;
      setIndicator({ left: active.offsetLeft, width: active.offsetWidth });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    window.addEventListener('resize', update);
    document.fonts?.ready?.then(update);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [activeTab, items]);

  return (
    <nav className="navbar glass" ref={listRef} aria-label={items.label}>
      <span
        className="nav-indicator"
        aria-hidden="true"
        style={{
          transform: `translateX(${indicator.left}px)`,
          width: `${indicator.width}px`,
        }}
      />
      {TAB_ORDER.map((tab) => (
        <button
          key={tab}
          type="button"
          data-tab={tab}
          className={`nav-button${activeTab === tab ? ' is-active' : ''}`}
          aria-current={activeTab === tab ? 'page' : undefined}
          onClick={() => onChange(tab)}
        >
          {items[tab]}
        </button>
      ))}
    </nav>
  );
}
