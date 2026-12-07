import { useEffect, useRef } from 'react';

/**
 * Revela a seção e, separadamente, cada bloco `.rise` dentro dela, na hora em que
 * aquele bloco entra na tela. No celular as seções são altas: se a seção inteira
 * animasse de uma vez, os blocos de baixo animariam fora da tela.
 */
export function useReveal<T extends HTMLElement>(_threshold = 0.2) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets: HTMLElement[] = [el, ...Array.from(el.querySelectorAll<HTMLElement>('.rise'))];

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((t) => t.classList.add('is-shown'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-shown');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return ref;
}
