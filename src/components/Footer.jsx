import { site } from '../config/site.js';
import { formatHours, getWhatsAppUrl } from '../lib/utils.js';
import Logo from './Logo.jsx';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons.jsx';

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center border border-white/15 text-bone/70 transition-colors duration-300 hover:border-gold hover:text-gold"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const { street, neighborhood, city, state, zip } = site.address;
  const year = new Date().getFullYear();
  const hasSocial = Boolean(site.social.instagram || site.social.facebook);

  return (
    <footer className="border-t border-white/10 bg-graphite-800 pb-10 pt-20 text-bone/70">
      <div className="container-x grid gap-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs font-display text-xl italic text-gold-light">{site.tagline}</p>
          <p className="mt-2 text-sm">{site.subtagline}</p>

          {hasSocial ? (
            <div className="mt-8 flex gap-3">
              {site.social.instagram ? (
                <SocialLink href={site.social.instagram} label="Instagram da Tiga Barber">
                  <InstagramIcon className="h-4 w-4" />
                </SocialLink>
              ) : null}
              {site.social.facebook ? (
                <SocialLink href={site.social.facebook} label="Facebook da Tiga Barber">
                  <FacebookIcon className="h-4 w-4" />
                </SocialLink>
              ) : null}
            </div>
          ) : null}
        </div>

        <div>
          <h3 className="footer-title">Endereço</h3>
          <p className="text-sm leading-relaxed">
            {street}
            <br />
            {neighborhood}, {city} – {state}
            <br />
            CEP {zip}
          </p>
          <a href="#localizacao" className="mt-4 inline-block text-sm text-gold transition-colors duration-300 hover:text-gold-light">
            Como chegar →
          </a>
        </div>

        <div>
          <h3 className="footer-title">Contato</h3>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm transition-colors duration-300 hover:text-gold"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp {site.whatsapp.display}
          </a>

          <h3 className="footer-title mt-10">Serviços</h3>
          <ul className="space-y-2 text-sm">
            {site.services.map((service) => (
              <li key={service.name}>
                <a href="#servicos" className="transition-colors duration-300 hover:text-gold">
                  {service.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer-title">Horários</h3>
          <ul className="space-y-3 text-sm">
            {site.hours.map((item) => {
              const defined = Boolean(item.open && item.close);
              return (
                <li key={item.day} className="flex justify-between gap-4 border-b border-white/5 pb-3">
                  <span>{item.day}</span>
                  <span className={defined ? 'text-bone' : 'text-bone/40'}>{formatHours(item)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="container-x mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-bone/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Tiga Barber. Todos os direitos reservados.</p>
        <p>Pelotas – RS</p>
      </div>
    </footer>
  );
}
