// Pirarucu desenhado em SVG (não existe emoji de pirarucu!): corpo
// comprido de arapaima, escamas grandes, nadadeiras dorsal e anal
// lá atrás, perto da cauda — a assinatura da espécie — com as
// bordas avermelhadas típicas.
export default function PeixePirarucu({
  largura = 36,
}: {
  largura?: number;
}) {
  return (
    <svg
      width={largura}
      height={(largura * 48) / 140}
      viewBox="0 0 140 48"
      role="img"
      aria-label="Pirarucu"
      style={{ verticalAlign: "-5px" }}
    >
      <defs>
        <linearGradient id="pirarucu-corpo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93a661" />
          <stop offset="55%" stopColor="#6f8348" />
          <stop offset="100%" stopColor="#526136" />
        </linearGradient>
      </defs>
      {/* nadadeira dorsal — bem atrás, perto da cauda */}
      <path
        d="M86 10 C98 3, 112 5, 121 12 C110 13, 97 12, 86 10 Z"
        fill="#a85b28"
        opacity="0.92"
      />
      {/* nadadeira anal — idem, embaixo */}
      <path
        d="M86 38 C98 45, 112 43, 121 36 C110 35, 97 36, 86 38 Z"
        fill="#a85b28"
        opacity="0.92"
      />
      {/* corpo comprido + cauda arredondada */}
      <path
        d="M8 24 C20 12, 46 7, 76 8 C100 9, 117 14, 125 20 L131 12 C135 19, 135 29, 131 36 L125 28 C117 34, 100 39, 76 40 C46 41, 20 36, 8 24 Z"
        fill="url(#pirarucu-corpo)"
        stroke="#3f4c2a"
        strokeWidth="1.4"
      />
      {/* nadadeira peitoral */}
      <path
        d="M40 29 C46 34, 53 34, 57 30 C51 26, 44 26, 40 29 Z"
        fill="#7c5a24"
        opacity="0.9"
      />
      {/* escamas grandes (arcos) */}
      <g
        fill="none"
        stroke="rgba(20,30,10,0.28)"
        strokeWidth="1.3"
      >
        <path d="M34 15 q7 7 0 14" />
        <path d="M48 12 q7 9 0 18" />
        <path d="M62 11 q7 10 0 20" />
        <path d="M76 11 q7 10 0 20" />
      </g>
      {/* escamas traseiras com borda avermelhada — marca do pirarucu */}
      <g fill="none" stroke="#c96f2e" strokeWidth="1.6">
        <path d="M90 12 q7 9 0 18" />
        <path d="M103 15 q6 7 0 14" />
      </g>
      {/* linha da guelra e linha lateral */}
      <path
        d="M27 13 C23 20, 23 28, 27 35"
        fill="none"
        stroke="rgba(20,30,10,0.35)"
        strokeWidth="1.4"
      />
      <path
        d="M32 24 C62 21, 96 21, 120 24"
        fill="none"
        stroke="rgba(255,255,240,0.35)"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      {/* olho */}
      <circle cx="17" cy="20" r="2.4" fill="#141c0d" />
      <circle cx="17.8" cy="19.2" r="0.8" fill="#fff" opacity="0.85" />
    </svg>
  );
}
