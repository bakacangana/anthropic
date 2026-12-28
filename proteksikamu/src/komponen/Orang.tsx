/** Tokoh sederhana. Kaki berpijak di y = 0, digambar ke arah atas. */
const KULIT = '#C68A62';

export function Ayah({ x, angkat = false, uban = false }: { x: number; angkat?: boolean; uban?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-20 -72h40l-3 70h-13l-4 -46 -4 46h-13z" fill="#21404A" />
      <path d="M-19 -2h17v5h-22q0 -5 5 -5zM2 -2h17q5 0 5 5h-22z" fill="#12242B" />
      <path d="M-24 -138q0 -14 14 -14h20q14 0 14 14l-2 70h-44z" fill="#E9EEF0" />
      <path d="M-24 -136q-10 30 -6 58" fill="none" stroke="#E9EEF0" strokeWidth="13" strokeLinecap="round" />
      <circle cx="-30" cy="-72" r="6" fill={KULIT} />
      {angkat ? (
        <>
          <path d="M20 -136q14 14 6 -6" fill="none" stroke="#E9EEF0" strokeWidth="13" strokeLinecap="round" />
          <circle cx="26" cy="-152" r="7" fill={KULIT} />
        </>
      ) : (
        <>
          <path d="M24 -136q10 30 6 58" fill="none" stroke="#E9EEF0" strokeWidth="13" strokeLinecap="round" />
          <circle cx="30" cy="-72" r="6" fill={KULIT} />
        </>
      )}
      <rect x="-6" y="-162" width="12" height="16" fill="#B37A54" />
      <circle cx="0" cy="-174" r="18" fill={KULIT} />
      <path d="M-19 -174q-1 -21 19 -21t19 21q-5 -10 -19 -10t-19 10z" fill={uban ? '#C9D2D5' : '#1B1B22'} />
    </g>
  );
}

export function Ibu({ x, warna = '#F4B52E' }: { x: number; warna?: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-13 -4h11v6h-14q0 -6 3 -6zM2 -4h11q3 0 3 6h-14z" fill="#12242B" />
      <path d="M-18 -128h36l12 124h-60z" fill="#2F7F8C" />
      <path d="M-20 -116q-10 24 -5 46M20 -116q10 24 5 46" fill="none" stroke="#2F7F8C" strokeWidth="12" strokeLinecap="round" />
      <circle cx="-25" cy="-65" r="5.5" fill={KULIT} /><circle cx="25" cy="-65" r="5.5" fill={KULIT} />
      <path d="M0 -176c-20 0 -23 16 -23 30 0 18 -6 28 -2 40 14 8 36 8 50 0 4 -12 -2 -22 -2 -40 0 -14 -3 -30 -23 -30z" fill={warna} />
      <ellipse cx="0" cy="-150" rx="13" ry="15" fill={KULIT} />
    </g>
  );
}

export function Anak({ x, skala = 1 }: { x: number; skala?: number }) {
  return (
    <g transform={`translate(${x} 0) scale(${skala})`}>
      <path d="M-13 -40h26l-2 38h-9l-2 -24 -2 24h-9z" fill="#8C1739" />
      <path d="M-13 -2h11v4h-15q0 -4 4 -4zM2 -2h11q4 0 4 4h-15z" fill="#12242B" />
      <rect x="-19" y="-80" width="38" height="34" rx="8" fill="#2467A6" />
      <path d="M-15 -78q0 -8 8 -8h14q8 0 8 8v40h-30z" fill="#fff" />
      <path d="M-15 -76q-8 16 -5 30M15 -76q8 16 5 30" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <circle cx="0" cy="-101" r="15" fill={KULIT} />
      <path d="M-16 -100q-1 -18 16 -18t16 18q-6 -9 -16 -9t-16 9z" fill="#1B1B22" />
    </g>
  );
}
