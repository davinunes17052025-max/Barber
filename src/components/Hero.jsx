import { site } from '../config/site.js';
import { getWhatsAppUrl } from '../lib/utils.js';
import Photo from './Photo.jsx';
import { StarIcon, WhatsAppIcon } from './Icons.jsx';

export default function Hero() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id="topo"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-32 sm:items-center sm:pb-24"
    >
      <div className="absolute inset-0">
        <Photo
          src={site.images.hero}
          alt="Interior da Tiga Barber"
          label="Foto da barbearia"
          eager
          className="h-full w-full"
        />
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-ink/50 via-ink/80 to-ink" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(201,165,92,0.14),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="container-x relative z-10 w-full">
        <div className="max-w-3xl">
          <p className="eyebrow animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Barbearia em Pelotas · Fragata
          </p>

          <h1
            className="animate-fade-up font-display text-[clamp(3.4rem,12vw,9rem)] font-medium uppercase leading-[0.9] tracking-[0.05em] text-bone"
            style={{ animationDelay: '0.25s' }}
          >
            Tiga Barber
          </h1>

          <div className="animate-fade-up mt-8 h-px w-24 bg-gold" style={{ animationDelay: '0.4s' }} />

          <p
            className="animate-fade-up mt-8 font-display text-3xl italic text-gold-light sm:text-4xl"
            style={{ animationDelay: '0.5s' }}
          >
            {site.tagline}
          </p>

          <p
            className="animate-fade-up mt-4 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg"
            style={{ animationDelay: '0.6s' }}
          >
            {site.subtagline}
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: '0.75s' }}
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <WhatsAppIcon className="h-4 w-4" />
              AGENDAR HORÁRIO
            </a>
            <a href="#servicos" className="btn-outline">
              CONHEÇA NOSSOS SERVIÇOS
            </a>
          </div>
        </div>

        <div
          className="animate-fade-up mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-sm text-bone/70"
          style={{ animationDelay: '0.9s' }}
        >
          <div className="flex items-center gap-3">
            <div className="flex gap-0.5 text-gold">
              {Array.from({ length: 5 }, (_, index) => (
                <StarIcon key={index} className="h-3.5 w-3.5" />
              ))}
            </div>
            <span>
              <span className="font-semibold text-bone">{site.rating.value}</span> no Google
            </span>
          </div>
          <span>{site.rating.count} avaliações</span>
          <span>
            {site.address.neighborhood}, {site.address.city} – {site.address.state}
          </span>
        </div>
      </div>
    </section>
  );
}
