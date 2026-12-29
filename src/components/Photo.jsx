import { useState } from 'react';

/**
 * Foto com fallback elegante: se o arquivo não existir (ou ainda não foi
 * colocado na pasta public/images), mostra um painel da marca no lugar.
 * O tamanho vem de className (ex.: "h-full w-full" ou "aspect-[4/5] w-full").
 */
export default function Photo({
  src,
  alt = '',
  label = '',
  fit = 'cover',
  eager = false,
  zoomOnHover = false,
  className = '',
}) {
  const [failed, setFailed] = useState(false);
  const canShowImage = Boolean(src) && !failed;
  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <div className={`relative overflow-hidden bg-graphite-800 ${className}`.trim()}>
      {canShowImage ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full ${fitClass} transition-transform duration-[1200ms] ease-out ${
            zoomOnHover ? 'group-hover:scale-105' : ''
          }`}
        />
      ) : (
        <PhotoPlaceholder label={label || alt} />
      )}
    </div>
  );
}

function PhotoPlaceholder({ label }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_30%_20%,#2b2b30_0%,#161618_45%,#0b0b0c_100%)]"
    >
      <span className="font-display text-5xl text-gold/70">T</span>
      <span className="h-px w-12 bg-gold/40" />
      {label ? (
        <span className="px-6 text-center text-[0.62rem] uppercase tracking-[0.3em] text-bone/45">{label}</span>
      ) : null}
    </div>
  );
}
