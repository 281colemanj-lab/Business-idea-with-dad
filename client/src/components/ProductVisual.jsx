import React from 'react';

export default function ProductVisual({ light = false }) {
  const tableColor = light ? '#e8edf5' : '#1B3A6B';
  const tableEdge = light ? '#c5d0e0' : '#0d2347';
  const postColor = light ? '#d0d8e8' : '#2a4a7f';
  const armColor = light ? '#b8c4d8' : '#3a5a8f';
  const textColor = light ? '#1B3A6B' : '#ffffff';
  const labelBg = light ? 'rgba(27,58,107,0.08)' : 'rgba(255,255,255,0.08)';

  return (
    <svg
      viewBox="0 0 520 360"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      role="img"
      aria-label="Lodge Table Gear Hub product diagram showing two posts with glove nozzles and helmet cradles mounted on a dining table"
    >
      {/* Background subtle glow */}
      <defs>
        <radialGradient id="bgGlow" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor={light ? '#e0e8f5' : '#2a4a8f'} stopOpacity="0.3" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor={light ? '#1B3A6B' : '#000000'} floodOpacity="0.2" />
        </filter>
        <filter id="gloveShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.25" />
        </filter>
      </defs>

      <ellipse cx="260" cy="200" rx="200" ry="80" fill="url(#bgGlow)" />

      {/* ── TABLE ── */}
      {/* Table top surface (angled perspective) */}
      <rect x="60" y="185" width="400" height="20" rx="4" fill={tableColor} filter="url(#shadow)" />
      {/* Table front face */}
      <rect x="60" y="205" width="400" height="10" rx="2" fill={tableEdge} />
      {/* Table legs */}
      <rect x="80" y="215" width="14" height="85" rx="3" fill={tableEdge} />
      <rect x="426" y="215" width="14" height="85" rx="3" fill={tableEdge} />
      <rect x="100" y="290" width="60" height="8" rx="2" fill={tableEdge} />
      <rect x="360" y="290" width="60" height="8" rx="2" fill={tableEdge} />

      {/* ── HEATING BOX (under table) ── */}
      <rect x="190" y="220" width="140" height="36" rx="5" fill="#E85D20" filter="url(#shadow)" />
      <rect x="192" y="222" width="136" height="32" rx="4" fill="#c94e18" />
      {/* Vent slots */}
      {[0,1,2,3,4,5,6,7,8].map((i) => (
        <rect key={i} x={198 + i * 14} y="228" width="8" height="20" rx="2" fill="#a33d10" />
      ))}
      {/* Power cable */}
      <path d="M 330 238 Q 360 238 370 250 L 370 300" stroke="#555" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Power plug */}
      <rect x="365" y="298" width="10" height="12" rx="2" fill="#444" />
      <rect x="368" y="302" width="2" height="6" rx="1" fill="#aaa" />
      <rect x="372" y="302" width="2" height="6" rx="1" fill="#aaa" />

      {/* ── LEFT POST SYSTEM ── */}
      {/* Post base collar (through table) */}
      <rect x="158" y="178" width="22" height="12" rx="3" fill="#E85D20" />
      {/* Main post */}
      <rect x="162" y="30" width="14" height="155" rx="4" fill={postColor} filter="url(#shadow)" />
      {/* Post top cap */}
      <rect x="158" y="26" width="22" height="10" rx="4" fill="#E85D20" />

      {/* Left helmet cradle */}
      {/* Cradle arc */}
      <path d="M 152 55 Q 155 30 169 28 Q 183 30 186 55" stroke={armColor} strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Cradle support arms */}
      <line x1="155" y1="50" x2="149" y2="62" stroke={armColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="183" y1="50" x2="189" y2="62" stroke={armColor} strokeWidth="3" strokeLinecap="round" />

      {/* Left helmet (dome shape) */}
      <ellipse cx="169" cy="52" rx="28" ry="20" fill="#2563eb" filter="url(#gloveShadow)" />
      <ellipse cx="169" cy="52" rx="28" ry="20" fill="none" stroke="#1d4ed8" strokeWidth="1.5" />
      {/* Helmet visor */}
      <path d="M 148 58 Q 169 68 190 58" stroke="#1d4ed8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Helmet goggle strap */}
      <ellipse cx="169" cy="48" rx="14" ry="8" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
      {/* Ventilation strip */}
      <path d="M 158 40 L 180 40" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
      {/* Helmet shine */}
      <ellipse cx="158" cy="44" rx="6" ry="4" fill="white" opacity="0.18" />

      {/* Left arm extensions */}
      {/* Upper left arm */}
      <line x1="162" y1="90" x2="120" y2="100" stroke={armColor} strokeWidth="5" strokeLinecap="round" />
      {/* Upper right arm */}
      <line x1="176" y1="90" x2="218" y2="100" stroke={armColor} strokeWidth="5" strokeLinecap="round" />
      {/* Lower left arm */}
      <line x1="162" y1="118" x2="120" y2="128" stroke={armColor} strokeWidth="5" strokeLinecap="round" />
      {/* Lower right arm */}
      <line x1="176" y1="118" x2="218" y2="128" stroke={armColor} strokeWidth="5" strokeLinecap="round" />

      {/* Left glove nozzles */}
      {/* Nozzle upper-left */}
      <rect x="108" y="97" width="12" height="28" rx="3" fill="#E85D20" />
      <ellipse cx="114" cy="97" rx="6" ry="3" fill="#c94e18" />
      {/* Heat indicator dot */}
      <circle cx="114" cy="89" r="3" fill="#fbbf24" opacity="0.8" />

      {/* Nozzle upper-right */}
      <rect x="218" y="97" width="12" height="28" rx="3" fill="#E85D20" />
      <ellipse cx="224" cy="97" rx="6" ry="3" fill="#c94e18" />
      <circle cx="224" cy="89" r="3" fill="#fbbf24" opacity="0.8" />

      {/* Nozzle lower-left */}
      <rect x="108" y="125" width="12" height="28" rx="3" fill="#E85D20" />
      <ellipse cx="114" cy="125" rx="6" ry="3" fill="#c94e18" />

      {/* Nozzle lower-right */}
      <rect x="218" y="125" width="12" height="28" rx="3" fill="#E85D20" />
      <ellipse cx="224" cy="125" rx="6" ry="3" fill="#c94e18" />

      {/* Left gloves hanging */}
      {/* Glove upper-left */}
      <g filter="url(#gloveShadow)">
        <rect x="104" y="120" width="20" height="36" rx="6" fill="#dc2626" />
        <rect x="104" y="120" width="9" height="16" rx="3" fill="#b91c1c" />
        <rect x="115" y="120" width="9" height="16" rx="3" fill="#b91c1c" />
        <rect x="104" y="148" width="20" height="10" rx="3" fill="#9f1a1a" />
        <ellipse cx="114" cy="122" rx="10" ry="3" fill="#ef4444" opacity="0.6" />
      </g>

      {/* Glove upper-right */}
      <g filter="url(#gloveShadow)">
        <rect x="214" y="120" width="20" height="36" rx="6" fill="#dc2626" />
        <rect x="214" y="120" width="9" height="16" rx="3" fill="#b91c1c" />
        <rect x="225" y="120" width="9" height="16" rx="3" fill="#b91c1c" />
        <rect x="214" y="148" width="20" height="10" rx="3" fill="#9f1a1a" />
        <ellipse cx="224" cy="122" rx="10" ry="3" fill="#ef4444" opacity="0.6" />
      </g>

      {/* Glove lower-left */}
      <g filter="url(#gloveShadow)">
        <rect x="104" y="148" width="20" height="36" rx="6" fill="#7c3aed" />
        <rect x="104" y="148" width="9" height="16" rx="3" fill="#6d28d9" />
        <rect x="115" y="148" width="9" height="16" rx="3" fill="#6d28d9" />
        <rect x="104" y="176" width="20" height="10" rx="3" fill="#5b21b6" />
      </g>

      {/* Glove lower-right */}
      <g filter="url(#gloveShadow)">
        <rect x="214" y="148" width="20" height="36" rx="6" fill="#7c3aed" />
        <rect x="214" y="148" width="9" height="16" rx="3" fill="#6d28d9" />
        <rect x="225" y="148" width="9" height="16" rx="3" fill="#6d28d9" />
        <rect x="214" y="176" width="20" height="10" rx="3" fill="#5b21b6" />
      </g>

      {/* ── RIGHT POST SYSTEM ── */}
      {/* Post base collar */}
      <rect x="340" y="178" width="22" height="12" rx="3" fill="#E85D20" />
      {/* Main post */}
      <rect x="344" y="30" width="14" height="155" rx="4" fill={postColor} filter="url(#shadow)" />
      {/* Post top cap */}
      <rect x="340" y="26" width="22" height="10" rx="4" fill="#E85D20" />

      {/* Right helmet cradle */}
      <path d="M 334 55 Q 337 30 351 28 Q 365 30 368 55" stroke={armColor} strokeWidth="4" fill="none" strokeLinecap="round" />
      <line x1="337" y1="50" x2="331" y2="62" stroke={armColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="365" y1="50" x2="371" y2="62" stroke={armColor} strokeWidth="3" strokeLinecap="round" />

      {/* Right helmet */}
      <ellipse cx="351" cy="52" rx="28" ry="20" fill="#16a34a" filter="url(#gloveShadow)" />
      <ellipse cx="351" cy="52" rx="28" ry="20" fill="none" stroke="#15803d" strokeWidth="1.5" />
      <path d="M 330 58 Q 351 68 372 58" stroke="#15803d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="351" cy="48" rx="14" ry="8" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
      <path d="M 340 40 L 362 40" stroke="#86efac" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="340" cy="44" rx="6" ry="4" fill="white" opacity="0.18" />

      {/* Right arm extensions */}
      <line x1="344" y1="90" x2="302" y2="100" stroke={armColor} strokeWidth="5" strokeLinecap="round" />
      <line x1="358" y1="90" x2="400" y2="100" stroke={armColor} strokeWidth="5" strokeLinecap="round" />
      <line x1="344" y1="118" x2="302" y2="128" stroke={armColor} strokeWidth="5" strokeLinecap="round" />
      <line x1="358" y1="118" x2="400" y2="128" stroke={armColor} strokeWidth="5" strokeLinecap="round" />

      {/* Right glove nozzles */}
      <rect x="290" y="97" width="12" height="28" rx="3" fill="#E85D20" />
      <ellipse cx="296" cy="97" rx="6" ry="3" fill="#c94e18" />
      <circle cx="296" cy="89" r="3" fill="#fbbf24" opacity="0.8" />

      <rect x="400" y="97" width="12" height="28" rx="3" fill="#E85D20" />
      <ellipse cx="406" cy="97" rx="6" ry="3" fill="#c94e18" />
      <circle cx="406" cy="89" r="3" fill="#fbbf24" opacity="0.8" />

      <rect x="290" y="125" width="12" height="28" rx="3" fill="#E85D20" />
      <ellipse cx="296" cy="125" rx="6" ry="3" fill="#c94e18" />

      <rect x="400" y="125" width="12" height="28" rx="3" fill="#E85D20" />
      <ellipse cx="406" cy="125" rx="6" ry="3" fill="#c94e18" />

      {/* Right gloves */}
      <g filter="url(#gloveShadow)">
        <rect x="286" y="120" width="20" height="36" rx="6" fill="#ea580c" />
        <rect x="286" y="120" width="9" height="16" rx="3" fill="#c2410c" />
        <rect x="297" y="120" width="9" height="16" rx="3" fill="#c2410c" />
        <rect x="286" y="148" width="20" height="10" rx="3" fill="#9a3412" />
      </g>

      <g filter="url(#gloveShadow)">
        <rect x="396" y="120" width="20" height="36" rx="6" fill="#ea580c" />
        <rect x="396" y="120" width="9" height="16" rx="3" fill="#c2410c" />
        <rect x="407" y="120" width="9" height="16" rx="3" fill="#c2410c" />
        <rect x="396" y="148" width="20" height="10" rx="3" fill="#9a3412" />
      </g>

      <g filter="url(#gloveShadow)">
        <rect x="286" y="148" width="20" height="36" rx="6" fill="#0891b2" />
        <rect x="286" y="148" width="9" height="16" rx="3" fill="#0e7490" />
        <rect x="297" y="148" width="9" height="16" rx="3" fill="#0e7490" />
        <rect x="286" y="176" width="20" height="10" rx="3" fill="#155e75" />
      </g>

      <g filter="url(#gloveShadow)">
        <rect x="396" y="148" width="20" height="36" rx="6" fill="#0891b2" />
        <rect x="396" y="148" width="9" height="16" rx="3" fill="#0e7490" />
        <rect x="407" y="148" width="9" height="16" rx="3" fill="#0e7490" />
        <rect x="396" y="176" width="20" height="10" rx="3" fill="#155e75" />
      </g>

      {/* ── BALACLAVA HOOKS (side hooks on posts) ── */}
      {/* Left balaclava hook */}
      <path d="M 162 145 Q 145 145 145 158 Q 145 168 155 168" stroke={armColor} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Balaclava shape */}
      <ellipse cx="150" cy="174" rx="11" ry="13" fill="#f59e0b" opacity="0.9" filter="url(#gloveShadow)" />
      <ellipse cx="150" cy="168" rx="8" ry="6" fill="#fbbf24" opacity="0.7" />

      {/* Right balaclava hook */}
      <path d="M 358" y1="145" Q 375 145 375 158 Q 375 168 365 168" stroke={armColor} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 358 145 Q 375 145 375 158 Q 375 168 365 168" stroke={armColor} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Balaclava shape */}
      <ellipse cx="370" cy="174" rx="11" ry="13" fill="#f59e0b" opacity="0.9" filter="url(#gloveShadow)" />
      <ellipse cx="370" cy="168" rx="8" ry="6" fill="#fbbf24" opacity="0.7" />

      {/* ── AIRFLOW INDICATORS ── */}
      {/* Warm air arrows coming from nozzles */}
      {[113, 223].map((x, i) => (
        <g key={i} opacity="0.5">
          <path d={`M ${x} 95 L ${x} 85`} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3,2" markerEnd="url(#arrow)" />
        </g>
      ))}
      {[295, 405].map((x, i) => (
        <g key={i} opacity="0.5">
          <path d={`M ${x} 95 L ${x} 85`} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3,2" />
        </g>
      ))}

      {/* ── LABELS ── */}
      {/* Helmet label */}
      <rect x="55" y="44" width="58" height="18" rx="4" fill={labelBg} />
      <text x="84" y="57" textAnchor="middle" fontSize="9" fill={textColor} fontFamily="Inter, sans-serif" fontWeight="600">Helmet Cradle</text>

      {/* Glove label */}
      <rect x="54" y="128" width="52" height="18" rx="4" fill={labelBg} />
      <text x="80" y="141" textAnchor="middle" fontSize="9" fill={textColor} fontFamily="Inter, sans-serif" fontWeight="600">Glove Nozzles</text>

      {/* Heating box label */}
      <rect x="194" y="250" width="132" height="18" rx="4" fill={labelBg} />
      <text x="260" y="263" textAnchor="middle" fontSize="9" fill={textColor} fontFamily="Inter, sans-serif" fontWeight="600">Heating Box (110V)</text>

      {/* Balaclava label */}
      <rect x="55" y="170" width="72" height="18" rx="4" fill={labelBg} />
      <text x="91" y="183" textAnchor="middle" fontSize="9" fill={textColor} fontFamily="Inter, sans-serif" fontWeight="600">Balaclava Hook</text>

      {/* Post label */}
      <line x1="176" y1="105" x2="196" y2="105" stroke={light ? '#1B3A6B' : '#ffffff'} strokeWidth="1" opacity="0.4" />
      <rect x="196" y="98" width="68" height="16" rx="3" fill={labelBg} />
      <text x="230" y="110" textAnchor="middle" fontSize="9" fill={textColor} fontFamily="Inter, sans-serif" fontWeight="600">Aluminum Post</text>

      {/* Brand mark */}
      <rect x="220" y="192" width="80" height="14" rx="3" fill={labelBg} />
      <text x="260" y="203" textAnchor="middle" fontSize="8" fill="#E85D20" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="1">COLEMAN VENTURES</text>
    </svg>
  );
}
