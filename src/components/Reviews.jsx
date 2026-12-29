import { site } from '../config/site.js';
import Reveal from './Reveal.jsx';
import { StarIcon } from './Icons.jsx';

export default function Reviews() {
  return (
    <section id="avaliacoes" className="scroll-mt-20 relative overflow-hidden bg-graphite py-24 sm:py-32">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(201,165,92,0.12),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="eyebrow">Reputação</p>
          <h2 className="section-title">Avaliações reais dos nossos clientes.</h2>

          <div className="mt-14 flex flex-col items-center gap-5">
            <p className="font-display text-7xl text-bone sm:text-8xl" aria-label={`Nota ${site.rating.value} de ${site.rating.max}`}>
              {site.rating.value}
            </p>

            <div className="flex gap-1.5 text-gold">
              {Array.from({ length: 5 }, (_, index) => (
                <StarIcon key={index} className="h-5 w-5" />
              ))}
            </div>

            <p className="text-base text-bone/70">
              Nota média no Google ·{' '}
              <span className="text-bone">{site.rating.count} avaliações</span>
            </p>
          </div>

          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-14"
          >
            VER AVALIAÇÕES NO GOOGLE
          </a>

          <p className="mt-6 text-xs text-bone/45">
            Os comentários dos clientes são exibidos diretamente no Google.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
