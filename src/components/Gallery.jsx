import { useEffect, useMemo, useState } from 'react';
import { site } from '../config/site.js';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';
import { ArrowIcon, CloseIcon } from './Icons.jsx';

const ALL = 'todos';

export default function Gallery() {
  const [filter, setFilter] = useState(ALL);
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = [{ id: ALL, label: 'Todos' }, ...site.gallery.categories];

  const items = useMemo(
    () =>
      filter === ALL
        ? site.gallery.items
        : site.gallery.items.filter((item) => item.category === filter),
    [filter],
  );

  const total = items.length;
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  const categoryLabel = (id) => site.gallery.categories.find((category) => category.id === id)?.label ?? '';

  const close = () => setActiveIndex(null);
  const prev = () => setActiveIndex((index) => (index - 1 + total) % total);
  const next = () => setActiveIndex((index) => (index + 1) % total);

  // Teclado (Esc, setas) e trava do scroll enquanto a foto está aberta.
  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index - 1 + total) % total);
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index + 1) % total);
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, total]);

  return (
    <section id="galeria" className="scroll-mt-20 bg-ink py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Galeria</p>
            <h2 className="section-title">Estilo em cada detalhe.</h2>
          </div>

          <div role="tablist" aria-label="Filtrar fotos por categoria" className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const selected = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(category.id);
                    setActiveIndex(null);
                  }}
                  className={`border px-4 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition duration-300 ${
                    selected
                      ? 'border-gold bg-gold text-ink'
                      : 'border-white/15 text-bone/70 hover:border-gold/60 hover:text-gold'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {items.map((item, index) => (
            <Reveal key={item.src} delay={(index % 3) * 100}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ampliar foto: ${item.alt}`}
                className="group relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
              >
                <Photo
                  src={item.src}
                  alt={item.alt}
                  label={categoryLabel(item.category)}
                  zoomOnHover
                  className="aspect-[4/5] w-full"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/90 via-ink/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-4 right-4 translate-y-2 text-sm text-bone opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {item.alt}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          onClick={close}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm animate-fade-in"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Fechar"
            className="absolute right-4 top-4 p-2 text-bone/80 transition-colors duration-300 hover:text-gold sm:right-8 sm:top-8"
          >
            <CloseIcon className="h-7 w-7" />
          </button>

          {total > 1 ? (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  prev();
                }}
                aria-label="Foto anterior"
                className="absolute left-2 top-1/2 -translate-y-1/2 p-3 text-bone/70 transition-colors duration-300 hover:text-gold sm:left-8"
              >
                <ArrowIcon className="h-7 w-7 rotate-180" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  next();
                }}
                aria-label="Próxima foto"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-bone/70 transition-colors duration-300 hover:text-gold sm:right-8"
              >
                <ArrowIcon className="h-7 w-7" />
              </button>
            </>
          ) : null}

          <figure onClick={(event) => event.stopPropagation()} className="w-full max-w-4xl">
            <Photo
              src={activeItem.src}
              alt={activeItem.alt}
              label={categoryLabel(activeItem.category)}
              fit="contain"
              eager
              className="h-[70vh] w-full"
            />
            <figcaption className="pt-4 text-center text-sm text-bone/70">{activeItem.alt}</figcaption>
          </figure>
        </div>
      ) : null}
    </section>
  );
}
