/**
 * Desenhos em traço da ArtDente (mesma família em todo o site).
 * Um desenho por tratamento, feito para o assunto: nada de ícone genérico.
 */

export type IlluKind = 'limpeza' | 'aparelho' | 'clareamento' | 'canal' | 'crianca' | 'restauracao' | 'raiox' | 'cirurgia' | 'protese';

export const TOOTH =
  'M19 10c5-1.6 9 1.2 13 1.2S40 8.4 45 10c7 2.3 10 10 8 18-1.5 6-4 10-5 16-1.2 6-2 14-6.5 14-4 0-4.5-6-6-10.5-.8-2.6-2.6-4.2-5.5-4.2s-4.7 1.6-5.5 4.2C26.5 52 26 58 22 58c-4.5 0-5.3-8-6.5-14-1-6-3.5-10-5-16-2-8 1-15.7 8.5-18Z';

export function Illu({ kind, className = '', draw = false }: { kind: IlluKind; className?: string; draw?: boolean }) {
  const d = draw ? 'illu-draw' : '';
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      {kind === 'limpeza' && (
        <>
          <path className={d} pathLength={1} d={TOOTH} {...common} />
          <path className={`${d} text-gold-500`} pathLength={1} d="M24 22c2-3 5-4 8-4" {...common} stroke="#C5A059" />
          <path className={d} pathLength={1} d="M52 6v8M48 10h8M8 40v6M5 43h6" {...common} stroke="#C5A059" strokeWidth={2} />
        </>
      )}
      {kind === 'aparelho' && (
        <>
          <g transform="translate(-6 4) scale(0.62)">
            <path className={d} pathLength={1} d={TOOTH} {...common} strokeWidth={3.6} />
          </g>
          <g transform="translate(26 4) scale(0.62)">
            <path className={d} pathLength={1} d={TOOTH} {...common} strokeWidth={3.6} />
          </g>
          <rect x="9.5" y="17" width="7" height="6" rx="1.2" fill="#C5A059" />
          <rect x="41.5" y="17" width="7" height="6" rx="1.2" fill="#C5A059" />
          <path className={d} pathLength={1} d="M3 20.5c10-2 48-2 58 0" {...common} stroke="#C5A059" strokeWidth={2} />
        </>
      )}
      {kind === 'clareamento' && (
        <>
          <g transform="translate(10 0) scale(0.7)">
            <path className={d} pathLength={1} d={TOOTH} {...common} strokeWidth={3.4} />
          </g>
          {['#B89A6A', '#D2BC92', '#E8DCC2', '#FFFFFF'].map((c, i) => (
            <rect
              key={c}
              x={8 + i * 12.5}
              y={48}
              width={9.5}
              height={11}
              rx={2.5}
              fill={c}
              stroke="currentColor"
              strokeWidth={1.4}
              className={draw ? 'illu-pop' : ''}
              style={draw ? { animationDelay: `${500 + i * 90}ms` } : undefined}
            />
          ))}
        </>
      )}
      {kind === 'canal' && (
        <>
          <path className={d} pathLength={1} d={TOOTH} {...common} />
          <path className={d} pathLength={1} d="M24 20c5 3 11 3 16 0" {...common} stroke="#C5A059" strokeWidth={2} />
          <path className={d} pathLength={1} d="M26.5 23c-.5 8-2 18-3.5 30M37.5 23c.5 8 2 18 3.5 30" {...common} stroke="#C5A059" strokeWidth={2} />
        </>
      )}
      {kind === 'crianca' && (
        <>
          <g transform="translate(7 6) scale(0.78)">
            <path className={d} pathLength={1} d={TOOTH} {...common} strokeWidth={3.1} />
          </g>
          <circle cx="26" cy="27" r="1.9" fill="currentColor" />
          <circle cx="38" cy="27" r="1.9" fill="currentColor" />
          <path className={d} pathLength={1} d="M27 33c3 3 7 3 10 0" {...common} stroke="#C5A059" strokeWidth={2.2} />
          <path className={d} pathLength={1} d="M54 8l1.5 3.5L59 13l-3.5 1.5L54 18l-1.5-3.5L49 13l3.5-1.5Z" {...common} stroke="#C5A059" strokeWidth={1.6} />
        </>
      )}
      {kind === 'restauracao' && (
        <>
          <path className={d} pathLength={1} d={TOOTH} {...common} />
          <path
            d="M33 14.5c4.5-2 10-.8 12 3.2 1.4 3-.6 6.6-4.8 6.8-3 .2-5.2 1.2-7.4-.6-2.6-2-2.6-7.4.2-9.4Z"
            fill="#C5A059"
            className={draw ? 'illu-pop' : ''}
            style={draw ? { animationDelay: '700ms' } : undefined}
          />
          <path className={d} pathLength={1} d="M14 52l-6 6M52 52l6 6" {...common} stroke="#C5A059" strokeWidth={1.8} />
        </>
      )}
      {kind === 'raiox' && (
        <>
          <rect className={d} pathLength={1} x="7" y="7" width="50" height="50" rx="5" {...common} />
          <g transform="translate(17 13) scale(0.47)">
            <path className={d} pathLength={1} d={TOOTH} {...common} strokeWidth={4.6} />
          </g>
          <path className={d} pathLength={1} d="M28.5 23c-.3 5-1 9.5-2 14M35.5 23c.3 5 1 9.5 2 14" {...common} stroke="#C5A059" strokeWidth={1.6} />
          <path className={draw ? 'illu-scan' : ''} d="M11 44h42" {...common} stroke="#C5A059" strokeWidth={2} />
          <path d="M11 12v5M11 12h5M53 12v5M53 12h-5M11 52v-5M11 52h5M53 52v-5M53 52h-5" {...common} strokeWidth={1.4} />
        </>
      )}
      {kind === 'cirurgia' && (
        <>
          <g transform="translate(6 14) rotate(-18 26 26) scale(0.7)">
            <path className={d} pathLength={1} d={TOOTH} {...common} strokeWidth={3.4} />
          </g>
          <path className={d} pathLength={1} d="M44 50c9-6 12-17 8-28" {...common} stroke="#C5A059" strokeWidth={2.2} />
          <path className={d} pathLength={1} d="M47 25l5-4 3 6" {...common} stroke="#C5A059" strokeWidth={2.2} />
          <path className={d} pathLength={1} d="M6 58h30" {...common} strokeWidth={1.6} strokeDasharray="2 4" />
        </>
      )}
      {kind === 'protese' && (
        <>
          <path
            className={d}
            pathLength={1}
            d="M19 8c5-1.6 9 1.2 13 1.2S40 6.4 45 8c7 2.3 10 9 8 16-.8 3-2.8 5-5.6 6H16.6c-2.8-1-4.8-3-5.6-6-2-7 1-13.7 8-16Z"
            {...common}
          />
          <path className={d} pathLength={1} d="M27 30v5h10v-5" {...common} strokeWidth={2} />
          <path className={d} pathLength={1} d="M25.5 35h13l-3 24h-7Z" {...common} strokeWidth={2} />
          <path className={d} pathLength={1} d="M25 40h14M26 45h12M27 50h10M28 55h8" {...common} stroke="#C5A059" strokeWidth={1.8} />
        </>
      )}
    </svg>
  );
}

export function ToothMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path d={TOOTH} fill="none" stroke="currentColor" strokeWidth={6} strokeLinejoin="round" />
    </svg>
  );
}

/** Qual desenho representa cada tratamento da lista completa (TREATMENTS). */
export const TREATMENT_ICON: Record<string, IlluKind> = {
  limpeza: 'limpeza',
  restauracoes: 'restauracao',
  clareamento: 'clareamento',
  ortodontia: 'aparelho',
  endodontia: 'canal',
  odontopediatria: 'crianca',
  'raio-x-documentacao': 'raiox',
  cirurgia: 'cirurgia',
  'proteses-implantes': 'protese',
};

/**
 * Odontograma: a arcada superior com a numeração FDI (18 a 28), como na ficha do dentista.
 * Os dentes se desenham um a um e um brilho dourado percorre a arcada devagar.
 */
const MOLARES_A_INCISIVOS = [1, 1, 0.95, 0.82, 0.78, 0.72, 0.64, 0.66];

export function Odontograma({ className = '' }: { className?: string }) {
  const cx = 300;
  const cy = 268;
  const rx = 248;
  const ry = 222;
  const numeros = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
  const dentes = numeros.map((n, i) => {
    const a = Math.PI - ((i + 0.5) * Math.PI) / 16;
    const x = cx + rx * Math.cos(a);
    const y = cy - ry * Math.sin(a);
    const rot = (Math.atan2(-Math.cos(a), -Math.sin(a)) * 180) / Math.PI;
    const tam = MOLARES_A_INCISIVOS[i < 8 ? i : 15 - i] * 0.86;
    const nx = cx + (rx - 66) * Math.cos(a);
    const ny = cy - (ry - 66) * Math.sin(a);
    return { n, i, x, y, rot, tam, nx, ny };
  });

  return (
    <svg viewBox="0 0 600 300" aria-hidden="true" className={className}>
      <path
        d={`M ${cx - rx + 70} ${cy + 26} A ${rx - 70} ${ry - 70} 0 0 1 ${cx + rx - 70} ${cy + 26}`}
        fill="none"
        stroke="rgba(197,160,89,0.35)"
        strokeWidth="1"
        strokeDasharray="3 6"
      />
      <path d={`M ${cx} ${cy - ry - 20} V ${cy + 30}`} stroke="rgba(197,160,89,0.3)" strokeWidth="1" strokeDasharray="2 6" />
      {dentes.map((t) => (
        <g key={t.n} transform={`translate(${t.x} ${t.y}) rotate(${t.rot}) scale(${t.tam}) translate(-32 -34)`}>
          <path
            d={TOOTH}
            className="illu-draw odonto-dente"
            pathLength={1}
            fill="transparent"
            stroke="currentColor"
            strokeWidth={2.6 / t.tam}
            strokeLinejoin="round"
            style={{ animationDelay: `${150 + t.i * 70}ms, ${1600 + t.i * 600}ms` }}
          />
        </g>
      ))}
      {dentes.map((t) => (
        <text
          key={`n${t.n}`}
          x={t.nx}
          y={t.ny}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="13"
          fontFamily="Schibsted Grotesk, sans-serif"
          fontWeight="600"
          fill="rgba(197,160,89,0.85)"
        >
          {t.n}
        </text>
      ))}
    </svg>
  );
}
