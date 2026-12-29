import { site } from '../config/site.js';
import { getWhatsAppUrl } from '../lib/utils.js';
import Reveal from './Reveal.jsx';
import { ArrowIcon } from './Icons.jsx';

export default function Services() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section id="servicos" className="scroll-mt-20 bg-graphite py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Serviços</p>
          <h2 className="section-title">Cada detalhe, do jeito certo.</h2>
          <p className="mt-6 text-base leading-relaxed text-bone/70">
            Escolha o serviço e agende seu horário direto pelo WhatsApp. Para valores, fale com a equipe.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {site.services.map((service, index) => (
            <Reveal key={service.name} delay={(index % 4) * 80} className="h-full">
              <article className="group flex h-full flex-col bg-graphite p-8 transition-colors duration-500 hover:bg-graphite-800 sm:p-10">
                <span className="font-display text-sm tracking-[0.3em] text-gold">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3 className="mt-6 text-2xl text-bone sm:text-[1.7rem]">{service.name}</h3>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-bone/65">{service.description}</p>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <span className={`whitespace-nowrap text-sm ${service.price ? 'font-semibold text-bone' : 'text-bone/50'}`}>
                    {service.price || 'Consulte valores'}
                  </span>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Agendar ${service.name} pelo WhatsApp`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition-all duration-300 hover:gap-3 hover:text-gold-light"
                  >
                    Agendar
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={(site.services.length % 4) * 80} className="h-full">
            <div className="flex h-full flex-col justify-between bg-gold p-8 text-ink sm:p-10">
              <div>
                <h3 className="text-2xl sm:text-[1.7rem]">Não encontrou o que procura?</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/75">
                  Fale com a equipe pelo WhatsApp e tire suas dúvidas sobre serviços e horários.
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:gap-3"
              >
                AGENDAR HORÁRIO
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
