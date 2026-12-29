import { site } from '../config/site.js';
import { getDirectionsUrl, getMapEmbedUrl, getWhatsAppUrl } from '../lib/utils.js';
import Reveal from './Reveal.jsx';
import { ArrowIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons.jsx';

export default function Location() {
  const { street, neighborhood, city, state, zip } = site.address;

  return (
    <section id="localizacao" className="scroll-mt-20 bg-graphite py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="flex flex-col justify-center lg:col-span-5">
          <p className="eyebrow">Localização</p>
          <h2 className="section-title">Barbearia no Fragata, em Pelotas.</h2>

          <address className="mt-10 space-y-7 not-italic">
            <div className="flex gap-4">
              <PinIcon className="mt-1 h-5 w-5 shrink-0 text-gold" />
              <div className="leading-relaxed text-bone/85">
                <p className="font-semibold text-bone">{street}</p>
                <p>
                  {neighborhood}, {city} – {state}
                </p>
                <p>CEP {zip}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-gold" />
              <a href={`tel:+${site.whatsapp.number}`} className="text-bone/85 transition-colors duration-300 hover:text-gold">
                {site.whatsapp.display}
              </a>
            </div>
          </address>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <a href={getDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="btn-primary">
              COMO CHEGAR
              <ArrowIcon className="h-4 w-4" />
            </a>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <WhatsAppIcon className="h-4 w-4" />
              FALAR NO WHATSAPP
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="relative min-h-[420px] overflow-hidden border border-white/10 lg:col-span-7">
          <iframe
            title="Mapa com a localização da Tiga Barber em Pelotas"
            src={getMapEmbedUrl()}
            className="absolute inset-0 h-full w-full"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}
