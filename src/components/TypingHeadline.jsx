import { useLayoutEffect, useState } from 'react';

const firstLine = 'Good ideas.';
const secondLine = 'Built properly.';
const totalCharacters = firstLine.length + secondLine.length;

export default function TypingHeadline() {
  // The full headline is readable in pre-rendered HTML, before JavaScript loads.
  const [characters, setCharacters] = useState(totalCharacters);

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    let position = 0;

    function finishForReducedMotion() {
      if (reducedMotion.matches) {
        window.clearTimeout(timer);
        setCharacters(totalCharacters);
      }
    }

    function typeNextCharacter() {
      position += 1;
      setCharacters(position);

      if (position < totalCharacters) {
        timer = window.setTimeout(typeNextCharacter, position === firstLine.length ? 400 : 75);
      }
    }

    if (reducedMotion.matches) {
      finishForReducedMotion();
    } else {
      setCharacters(0);
      timer = window.setTimeout(typeNextCharacter, 200);
    }

    reducedMotion.addEventListener('change', finishForReducedMotion);
    return () => {
      window.clearTimeout(timer);
      reducedMotion.removeEventListener('change', finishForReducedMotion);
    };
  }, []);

  const typing = characters < totalCharacters;

  return (
    <h1 id="hero-title" aria-label={`${firstLine} ${secondLine}`}>
      <span className="type-line" aria-hidden="true">
        <span className="type-measure">{firstLine}</span>
        <span className={`type-content${typing && characters < firstLine.length ? ' typing-active' : ''}`}>
          {firstLine.slice(0, characters)}
        </span>
      </span>
      <span className="type-line type-line-accent" aria-hidden="true">
        <span className="type-measure">{secondLine}</span>
        <span className={`type-content${typing && characters >= firstLine.length ? ' typing-active' : ''}`}>
          {secondLine.slice(0, Math.max(0, characters - firstLine.length))}
        </span>
      </span>
    </h1>
  );
}
