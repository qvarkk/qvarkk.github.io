import { useCallback, useEffect, useRef, useState } from 'react';
import bachelorMe from '../../assets/images/bachelor-me.jpg';
import ssu from '../../assets/images/ssu.jpg';
import sng from '../../assets/images/sng.jpg';

// Картинки идут в том же порядке, что и слайды в YAML (about.slides).
const SLIDE_IMAGES = [bachelorMe, ssu, sng];

// Пауза после анимации перехода и пауза, пока идёт инерция тачпада.
const WHEEL_LOCK_MS = 650;
const WHEEL_IDLE_MS = 180;

export default function AboutPage({ text }) {
  const scrollerRef = useRef(null);
  const slideRefs = useRef([]);
  const wheelLockUntilRef = useRef(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const getClosestSlideIndex = useCallback(() => {
    const scroller = scrollerRef.current;
    const slides = slideRefs.current.filter(Boolean);
    if (!scroller || slides.length === 0) return 0;

    const middle = scroller.scrollTop + scroller.clientHeight / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    slides.forEach((slide, index) => {
      const center = slide.offsetTop + slide.offsetHeight / 2;
      const distance = Math.abs(center - middle);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  }, []);

  const updateActiveSlide = useCallback(() => {
    setActiveSlide(getClosestSlideIndex());
  }, [getClosestSlideIndex]);

  const goToSlide = useCallback((index) => {
    const scroller = scrollerRef.current;
    const slide = slideRefs.current[index];
    if (!scroller || !slide) return;
    scroller.scrollTo({ top: slide.offsetTop, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    updateActiveSlide();
    window.addEventListener('resize', updateActiveSlide);
    return () => window.removeEventListener('resize', updateActiveSlide);
  }, [updateActiveSlide, text]);

  // Колесо мыши/тачпад: сами перелистываем ровно один слайд плавной анимацией.
  // Нативный scroll-snap с колесом переключает слайды слишком резко.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const onWheel = (event) => {
      if (event.ctrlKey) return; // масштабирование страницы
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      event.preventDefault();

      const now = performance.now();
      if (now < wheelLockUntilRef.current) {
        // Продлеваем паузу, пока идёт инерция тачпада.
        wheelLockUntilRef.current = Math.max(
          wheelLockUntilRef.current,
          now + WHEEL_IDLE_MS,
        );
        return;
      }

      const current = getClosestSlideIndex();
      const direction = event.deltaY > 0 ? 1 : -1;
      const next = current + direction;
      if (next < 0 || next >= slideRefs.current.length) return;

      wheelLockUntilRef.current = now + WHEEL_LOCK_MS;
      goToSlide(next);
    };

    scroller.addEventListener('wheel', onWheel, { passive: false });
    return () => scroller.removeEventListener('wheel', onWheel);
  }, [getClosestSlideIndex, goToSlide]);

  return (
    <section className="about" aria-label={text.title}>
      <div className="about-dots" role="group" aria-label={text.dotsLabel}>
        {text.slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            className={`about-dot${activeSlide === index ? ' is-active' : ''}`}
            aria-label={`${text.slideLabel} ${index + 1}`}
            aria-current={activeSlide === index ? 'true' : undefined}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>

      <div
        className="about-scroller"
        ref={scrollerRef}
        onScroll={updateActiveSlide}
        tabIndex={0}
      >
        {text.slides.map((slide, index) => (
          <article
            key={slide.title}
            ref={(node) => {
              slideRefs.current[index] = node;
            }}
            className={`about-slide${index === 1 ? ' is-reversed' : ''}`}
          >
            <div className="about-copy">
              <span className="badge">{slide.badge}</span>
              {index === 0 ? (
                <h1 className="slide-title">{slide.title}</h1>
              ) : (
                <h2 className="slide-title">{slide.title}</h2>
              )}
              <p className="slide-text">{slide.text}</p>
            </div>
            <div className="about-media">
              <img
                src={SLIDE_IMAGES[index]}
                alt={slide.imageAlt}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
