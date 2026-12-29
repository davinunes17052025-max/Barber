import { site } from '../config/site.js';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';

const pillars = [
  {
    title: 'Atendimento de qualidade',
    text: 'Atenção do primeiro contato até a finalização, com uma conversa para entender exatamente o que você procura.',
  },
  {
    title: 'Cuidado com os detalhes',
    text: 'Acabamento preciso em cada linha, da nuca ao contorno da barba. É nos detalhes que o corte ganha forma.',
  },
  {
    title: 'Estilo e personalidade',
    text: 'Cortes que respeitam o seu jeito, do clássico ao mais moderno, sempre alinhados ao que combina com você.',
  },
  {
    title: 'Compromisso com a satisfação',
    text: 'O objetivo é você sair confiante, satisfeito e com vontade de voltar.',
  },
];

export default function About() {
  return (
    <section id="sobre" className="scroll-mt-20 bg-ink py-24 sm:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative">
          <Photo
            src={site.images.about}
            alt="Ambiente da Tiga Barber"
            label="Foto do ambiente"
            className="aspect-[4/5] w-full"
          />
          <div
            className="absolute -bottom-6 -right-6 hidden h-40 w-40 border border-gold/40 sm:block"
            aria-hidden="true"
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Sobre a barbearia</p>
            <h2 className="section-title">Atenção em cada detalhe.</h2>
            <p className="mt-8 text-lg leading-relaxed text-bone/75">
              Na Tiga Barber, o atendimento vai além da cadeira. Cada visita é um momento para cuidar de você com
              atenção, entender o que você procura e entregar um resultado que tenha a sua cara.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 100} className="h-full">
                <div className="h-full bg-ink p-6 sm:p-7">
                  <span className="font-display text-sm tracking-[0.3em] text-gold">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-xl text-bone">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone/65">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
