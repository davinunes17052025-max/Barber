/** Logotipo tipográfico da Tiga Barber. Troque por uma logo em imagem se houver. */
export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex select-none flex-col leading-none ${className}`.trim()}>
      <span className="font-display text-[1.35rem] font-medium tracking-[0.34em] text-bone">TIGA</span>
      <span className="mt-1.5 flex items-center gap-2 text-[0.52rem] font-semibold uppercase tracking-[0.5em] text-gold">
        <span className="h-px w-3 bg-gold" />
        Barber
        <span className="h-px w-3 bg-gold" />
      </span>
    </span>
  );
}
