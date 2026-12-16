import React, { useState } from 'react';
import { DiagramLabel, TextbookDiagram } from '../../types/curriculum';

interface DiagramSVGRendererProps {
  diagram: TextbookDiagram;
  showLabels: boolean;
  compact?: boolean;
  highlightedLabelId?: string | null;
  onSelectLabel?: (label: DiagramLabel) => void;
}

const renderFigureIllustration = (id: string) => {
  switch (id) {
    case 'fig-1-1':
      return (
        <g>
          {/* Left: Betel Epidermis with Stomata */}
          <rect x="18" y="34" width="112" height="152" rx="8" fill="#064e3b" fillOpacity="0.35" stroke="#10b981" strokeWidth="1.5" />
          {[0, 1, 2].map((r) =>
            [0, 1].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={26 + c * 48}
                y={46 + r * 42}
                width="42"
                height="34"
                rx="6"
                fill="#065f46"
                stroke="#34d399"
                strokeWidth="1.2"
              />
            ))
          )}
          <ellipse cx="74" cy="126" rx="14" ry="9" fill="#022c22" stroke="#6ee7b7" strokeWidth="2.2" />
          <ellipse cx="74" cy="126" rx="4" ry="2.5" fill="#050811" />

          {/* Middle: Potato Parenchyma + Starch Grains */}
          <rect x="144" y="34" width="112" height="152" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          {[
            [178, 76], [222, 78], [178, 134], [224, 136],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="22" fill="#1e293b" stroke="#7dd3fc" strokeWidth="1.4" />
              <ellipse cx={cx - 5} cy={cy - 4} rx="6" ry="4.5" fill="#fde047" fillOpacity="0.7" />
              <ellipse cx={cx + 6} cy={cy + 5} rx="5" ry="4" fill="#fde047" fillOpacity="0.7" />
            </g>
          ))}

          {/* Right: Cross Section of Balsam Stem */}
          <rect x="270" y="34" width="112" height="152" rx="8" fill="#082f49" fillOpacity="0.3" stroke="#a855f7" strokeWidth="1.5" />
          <circle cx="326" cy="110" r="44" fill="#064e3b" fillOpacity="0.35" stroke="#34d399" strokeWidth="2.2" />
          <circle cx="326" cy="110" r="22" fill="#0f172a" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 2" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <circle
                key={i}
                cx={326 + Math.cos(a) * 31}
                cy={110 + Math.sin(a) * 31}
                r="5.5"
                fill="#c084fc"
                stroke="#f59e0b"
                strokeWidth="1.2"
              />
            );
          })}
        </g>
      );

    case 'fig-1-2':
      return (
        <g>
          {/* External Root */}
          <path d="M165,24 L235,24 L222,125 Q214,175 200,192 Q186,175 178,125 Z" fill="#451a03" stroke="#92400e" strokeWidth="2" />
          <path d="M178,125 L222,125 Q214,172 200,188 Q186,172 178,125 Z" fill="#d9f99d" fillOpacity="0.78" />
          <path d="M188,168 Q200,194 212,168 Q200,180 188,168 Z" fill="#92400e" />
          <line x1="150" y1="60" x2="250" y2="60" stroke="#78350f" strokeWidth="1.2" strokeDasharray="3 3" />
        </g>
      );

    case 'fig-1-3':
      return (
        <g>
          {/* LS Root Apex */}
          <path d="M135,20 L265,20 L255,145 Q240,195 200,202 Q160,195 145,145 Z" fill="#064e3b" fillOpacity="0.3" stroke="#34d399" strokeWidth="1.8" />
          {/* Cell Grid: Differentiation (top), Elongation (mid), Meristem (bottom), Root Cap */}
          <line x1="138" y1="68" x2="262" y2="68" stroke="#38bdf8" strokeDasharray="4 3" strokeWidth="1" />
          <line x1="142" y1="115" x2="258" y2="115" stroke="#a855f7" strokeDasharray="4 3" strokeWidth="1" />
          <line x1="152" y1="162" x2="248" y2="162" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1" />
          {/* Meristematic small cells with big nuclei */}
          {[0, 1, 2, 3].map((c) =>
            [0, 1].map((r) => (
              <g key={`${c}-${r}`}>
                <rect x={160 + c * 20} y={122 + r * 18} width="18" height="16" fill="#065f46" stroke="#34d399" strokeWidth="1" />
                <circle cx={169 + c * 20} cy={130 + r * 18} r="4" fill="#c084fc" />
              </g>
            ))
          )}
          {/* Root cap */}
          <path d="M155,164 Q200,206 245,164 Z" fill="#b45309" fillOpacity="0.7" stroke="#fbbf24" strokeWidth="1.2" />
        </g>
      );

    case 'fig-1-4':
      return (
        <g>
          {/* Whole Plant showing 3 meristems + Axillary bud + CS A-B */}
          <line x1="90" y1="155" x2="295" y2="155" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="190" y="36" width="20" height="120" rx="4" fill="#166534" stroke="#34d399" strokeWidth="1.5" />
          {/* Shoot apex */}
          <polygon points="200,18 188,40 212,40" fill="#34d399" />
          {/* Axillary bud on left */}
          <path d="M190,68 L168,54 L174,72 Z" fill="#6ee7b7" />
          {/* Intercalary node */}
          <rect x="187" y="82" width="26" height="8" rx="3" fill="#22d3ee" />
          <path d="M210,85 Q248,68 258,82 Q232,96 210,88 Z" fill="#10b981" />
          {/* Lateral cambium stripes & A-B cut line */}
          <line x1="193" y1="100" x2="193" y2="150" stroke="#fbbf24" strokeWidth="3" />
          <line x1="207" y1="100" x2="207" y2="150" stroke="#fbbf24" strokeWidth="3" />
          <line x1="176" y1="126" x2="224" y2="126" stroke="#fde047" strokeWidth="1.2" strokeDasharray="3 2" />
          {/* CS A-B inset */}
          <circle cx="88" cy="116" r="24" fill="#064e3b" fillOpacity="0.45" stroke="#34d399" strokeWidth="1.5" />
          <circle cx="88" cy="116" r="14" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="4 2" />
          {/* Roots */}
          <path d="M196,155 L196,196 M196,168 L175,188 M196,174 L218,192" stroke="#92400e" strokeWidth="3" fill="none" />
          <circle cx="196" cy="197" r="5" fill="#a855f7" />
        </g>
      );

    case 'fig-1-5':
      return (
        <g>
          {/* Dicot Stem Cross-Section */}
          <circle cx="200" cy="110" r="88" fill="#064e3b" fillOpacity="0.3" stroke="#34d399" strokeWidth="3" />
          <circle cx="200" cy="110" r="78" fill="none" stroke="#22d3ee" strokeWidth="4" strokeDasharray="10 4" />
          <circle cx="200" cy="110" r="34" fill="#065f46" fillOpacity="0.35" stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2;
            const x = 200 + Math.cos(a) * 54;
            const y = 110 + Math.sin(a) * 54;
            return (
              <g key={i} transform={`translate(${x},${y}) rotate(${(a * 180) / Math.PI})`}>
                <ellipse cx="7" cy="0" rx="6" ry="9" fill="#a855f7" fillOpacity="0.8" />
                <line x1="1" y1="-9" x2="1" y2="9" stroke="#fbbf24" strokeWidth="2.5" />
                <ellipse cx="-7" cy="0" rx="7" ry="9" fill="#38bdf8" fillOpacity="0.85" />
              </g>
            );
          })}
        </g>
      );

    case 'fig-1-6':
      return (
        <g>
          {/* 3 Simple Permanent Tissues side by side */}
          {/* Parenchyma */}
          <g transform="translate(30,45)">
            <circle cx="30" cy="40" r="22" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
            <circle cx="72" cy="40" r="22" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
            <circle cx="51" cy="78" r="22" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
          </g>
          {/* Collenchyma */}
          <g transform="translate(155,45)">
            <polygon points="25,18 65,18 75,55 45,78 15,55" fill="#164e63" stroke="#22d3ee" strokeWidth="4" />
            <polygon points="45,78 75,55 95,88 65,112 35,98" fill="#164e63" stroke="#22d3ee" strokeWidth="4" />
          </g>
          {/* Sclerenchyma */}
          <g transform="translate(278,45)">
            <polygon points="22,22 68,22 82,62 45,95 10,62" fill="#78350f" stroke="#f59e0b" strokeWidth="9" />
            <circle cx="46" cy="58" r="7" fill="#050811" />
          </g>
        </g>
      );

    case 'fig-1-7':
      return (
        <g>
          {/* Parenchyma TS (left) & LS (right) */}
          <g transform="translate(35,38)">
            <circle cx="48" cy="48" r="32" fill="#065f46" stroke="#34d399" strokeWidth="1.6" />
            <circle cx="108" cy="48" r="32" fill="#065f46" stroke="#34d399" strokeWidth="1.6" />
            <circle cx="78" cy="98" r="32" fill="#065f46" stroke="#34d399" strokeWidth="1.6" />
            <circle cx="50" cy="48" r="19" fill="#38bdf8" fillOpacity="0.4" />
            <circle cx="28" cy="54" r="5" fill="#c084fc" />
            <polygon points="72,62 84,62 78,72" fill="#050811" />
          </g>
          <g transform="translate(230,38)">
            <rect x="0" y="10" width="55" height="58" rx="8" fill="#065f46" stroke="#34d399" strokeWidth="1.6" />
            <rect x="60" y="10" width="55" height="58" rx="8" fill="#065f46" stroke="#34d399" strokeWidth="1.6" />
            <rect x="0" y="72" width="55" height="58" rx="8" fill="#065f46" stroke="#34d399" strokeWidth="1.6" />
            <rect x="60" y="72" width="55" height="58" rx="8" fill="#065f46" stroke="#34d399" strokeWidth="1.6" />
          </g>
        </g>
      );

    case 'fig-1-8':
      return (
        <g>
          {/* Collenchyma TS + LS */}
          <g transform="translate(35,38)">
            {[
              [42, 38], [92, 38], [67, 82],
            ].map(([x, y], i) => (
              <g key={i}>
                <polygon
                  points={`${x},${y - 24} ${x + 22},${y - 12} ${x + 22},${y + 12} ${x},${y + 24} ${x - 22},${y + 12} ${x - 22},${y - 12}`}
                  fill="#0e7490"
                  fillOpacity="0.45"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                />
                <circle cx={x} cy={y - 24} r="5" fill="#67e8f9" />
                <circle cx={x + 22} cy={y - 12} r="5" fill="#67e8f9" />
              </g>
            ))}
          </g>
          <g transform="translate(225,32)">
            <rect x="0" y="0" width="42" height="145" rx="6" fill="#0e7490" fillOpacity="0.4" stroke="#22d3ee" strokeWidth="3.5" />
            <rect x="46" y="0" width="42" height="145" rx="6" fill="#0e7490" fillOpacity="0.4" stroke="#22d3ee" strokeWidth="3.5" />
            <circle cx="21" cy="70" r="6" fill="#c084fc" />
            <circle cx="67" cy="52" r="6" fill="#c084fc" />
          </g>
        </g>
      );

    case 'fig-1-9':
      return (
        <g>
          {/* Fibres (left) & Sclereid (right) */}
          <path d="M90,28 L108,80 L108,145 L90,192 L72,145 L72,80 Z" fill="#78350f" stroke="#f59e0b" strokeWidth="7" />
          <line x1="90" y1="55" x2="90" y2="165" stroke="#050811" strokeWidth="4" />
          <g transform="translate(275,110)">
            <circle cx="0" cy="0" r="56" fill="#78350f" stroke="#f59e0b" strokeWidth="12" />
            <circle cx="0" cy="0" r="14" fill="#050811" />
            <line x1="-42" y1="0" x2="-14" y2="0" stroke="#050811" strokeWidth="2.5" />
            <line x1="14" y1="0" x2="42" y2="0" stroke="#050811" strokeWidth="2.5" />
            <line x1="0" y1="-42" x2="0" y2="-14" stroke="#050811" strokeWidth="2.5" />
          </g>
        </g>
      );

    case 'fig-1-10':
      return (
        <g>
          <ellipse cx="200" cy="110" rx="85" ry="78" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          <path d="M135,75 Q200,32 265,75 L250,98 L150,98 Z" fill="#7e22ce" fillOpacity="0.7" stroke="#c084fc" strokeWidth="1.5" />
          <rect x="145" y="100" width="110" height="12" fill="#f59e0b" />
          <path d="M145,115 L255,115 Q200,185 145,115 Z" fill="#0369a1" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="182" cy="138" r="10" fill="#050811" stroke="#7dd3fc" strokeWidth="2" />
          <circle cx="218" cy="138" r="10" fill="#050811" stroke="#7dd3fc" strokeWidth="2" />
        </g>
      );

    case 'fig-1-11':
      return (
        <g>
          {/* 4 Xylem Components */}
          {/* Vessel */}
          <rect x="48" y="34" width="44" height="145" fill="#0369a1" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="2.5" />
          {[55, 85, 115, 145].map((y) => (
            <line key={y} x1="48" y1={y} x2="92" y2={y} stroke="#fbbf24" strokeWidth="3" />
          ))}
          {/* Tracheid */}
          <polygon points="155,34 172,70 172,145 155,180 138,145 138,70" fill="#0284c7" fillOpacity="0.4" stroke="#7dd3fc" strokeWidth="2" />
          <circle cx="155" cy="95" r="3" fill="#e0f2fe" />
          <circle cx="155" cy="122" r="3" fill="#e0f2fe" />
          {/* Xylem Fibre */}
          <polygon points="240,34 250,80 250,140 240,180 230,140 230,80" fill="#78350f" stroke="#f59e0b" strokeWidth="4" />
          {/* Xylem Parenchyma */}
          <rect x="305" y="55" width="46" height="95" rx="6" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
          <circle cx="328" cy="100" r="7" fill="#c084fc" />
        </g>
      );

    case 'fig-1-12':
      return (
        <g>
          {/* LS Phloem */}
          <rect x="105" y="24" width="76" height="82" fill="#581c87" fillOpacity="0.4" stroke="#c084fc" strokeWidth="2" />
          <rect x="105" y="114" width="76" height="82" fill="#581c87" fillOpacity="0.4" stroke="#c084fc" strokeWidth="2" />
          {/* Sieve Plate */}
          <line x1="105" y1="110" x2="181" y2="110" stroke="#f0abfc" strokeWidth="5" strokeDasharray="6 4" />
          {/* Companion Cell */}
          <rect x="188" y="24" width="38" height="172" rx="4" fill="#065f46" fillOpacity="0.6" stroke="#34d399" strokeWidth="2" />
          <ellipse cx="207" cy="98" rx="8" ry="14" fill="#fb7185" />
          {/* Phloem Parenchyma */}
          <rect x="240" y="34" width="52" height="72" rx="6" fill="#0f766e" fillOpacity="0.45" stroke="#2dd4bf" strokeWidth="1.5" />
          <rect x="240" y="112" width="52" height="72" rx="6" fill="#0f766e" fillOpacity="0.45" stroke="#2dd4bf" strokeWidth="1.5" />
        </g>
      );

    case 'fig-1-13':
      return (
        <g>
          {/* CS Phloem */}
          <circle cx="155" cy="95" r="36" fill="#581c87" fillOpacity="0.45" stroke="#c084fc" strokeWidth="2.5" />
          {[
            [145, 85], [165, 85], [155, 102], [142, 108], [168, 108],
          ].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r="4.5" fill="#050811" stroke="#f0abfc" strokeWidth="1" />
          ))}
          {/* Companion cell */}
          <polygon points="198,68 232,62 225,105 192,98" fill="#065f46" stroke="#34d399" strokeWidth="2" />
          <circle cx="212" cy="84" r="6" fill="#fb7185" />
          {/* Phloem parenchyma */}
          <circle cx="135" cy="155" r="24" fill="#0f766e" fillOpacity="0.5" stroke="#2dd4bf" strokeWidth="1.5" />
          {/* Phloem fibre */}
          <polygon points="245,130 282,135 288,170 250,180 232,155" fill="#78350f" stroke="#f59e0b" strokeWidth="6" />
        </g>
      );

    case 'fig-1-14':
      return (
        <g>
          {/* Human Silhouette */}
          <circle cx="200" cy="40" r="20" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
          <circle cx="200" cy="38" r="11" fill="#22d3ee" fillOpacity="0.7" />
          <rect x="172" y="65" width="56" height="82" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
          <circle cx="206" cy="94" r="11" fill="#fb7185" />
          <rect x="148" y="68" width="18" height="62" rx="8" fill="#1e293b" stroke="#34d399" strokeWidth="1.8" />
          <rect x="234" y="68" width="18" height="62" rx="8" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.8" />
          <rect x="178" y="150" width="18" height="52" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
          <rect x="204" y="150" width="18" height="52" rx="6" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
        </g>
      );

    case 'fig-1-15':
      return (
        <g>
          {/* Basement Membrane */}
          <rect x="25" y="148" width="350" height="12" rx="3" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Squamous */}
          <rect x="35" y="122" width="90" height="24" rx="4" fill="#065f46" stroke="#34d399" strokeWidth="1.8" />
          <ellipse cx="80" cy="134" rx="10" ry="4" fill="#a855f7" />
          {/* Cuboidal */}
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${148 + i * 44}, 102)`}>
              <rect x="0" y="0" width="40" height="44" rx="4" fill="#0e7490" stroke="#22d3ee" strokeWidth="1.8" />
              <circle cx="20" cy="22" r="8" fill="#c084fc" />
            </g>
          ))}
          {/* Columnar */}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${260 + i * 36}, 62)`}>
              <rect x="0" y="0" width="32" height="84" rx="4" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.8" />
              <ellipse cx="16" cy="64" rx="6" ry="10" fill="#f43f5e" />
            </g>
          ))}
        </g>
      );

    case 'fig-1-16':
      return (
        <g>
          {/* Human Arm Connective Tissues */}
          <path d="M55,75 Q175,55 340,95 L340,145 Q175,165 55,135 Z" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          {/* Humerus & Radius */}
          <rect x="82" y="92" width="110" height="22" rx="8" fill="#f1f5f9" stroke="#fbbf24" strokeWidth="2" />
          <circle cx="200" cy="103" r="13" fill="#38bdf8" fillOpacity="0.8" />
          <rect x="216" y="95" width="96" height="16" rx="6" fill="#f1f5f9" stroke="#fbbf24" strokeWidth="2" />
          {/* Blood vessel */}
          <path d="M80,126 Q190,138 310,122" stroke="#ef4444" strokeWidth="6" fill="none" />
          {/* Adipose cluster */}
          <circle cx="115" cy="140" r="8" fill="#fde047" fillOpacity="0.75" />
          <circle cx="132" cy="142" r="7" fill="#fde047" fillOpacity="0.75" />
        </g>
      );

    case 'fig-1-17':
      return (
        <g>
          {/* Blood Smear */}
          <rect x="30" y="25" width="340" height="170" rx="14" fill="#450a0a" fillOpacity="0.35" stroke="#fb7185" strokeWidth="1.5" />
          {[
            [90, 82], [140, 125], [175, 72], [110, 148], [218, 138],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="18" fill="#e11d48" stroke="#fda4af" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="7" fill="#881337" />
            </g>
          ))}
          {/* White Blood Cell */}
          <circle cx="272" cy="95" r="24" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="2" />
          <path d="M262,88 Q272,78 282,92 Q284,108 268,106 Q258,100 262,88 Z" fill="#7c3aed" />
          {/* Platelets */}
          <polygon points="285,152 296,148 302,158 290,164" fill="#fbbf24" />
          <polygon points="310,138 320,136 322,146 312,148" fill="#fbbf24" />
        </g>
      );

    case 'fig-1-18':
      return (
        <g>
          {/* Smooth Muscle Spindle Cells */}
          {[56, 98, 140].map((y, idx) => (
            <g key={idx}>
              <path
                d={`M65,${y} Q200,${y - 26} 335,${y} Q200,${y + 26} 65,${y} Z`}
                fill="#065f46"
                fillOpacity="0.65"
                stroke="#34d399"
                strokeWidth="2"
              />
              <ellipse cx="200" cy={y} rx="14" ry="6" fill="#c084fc" />
            </g>
          ))}
        </g>
      );

    case 'fig-1-19':
      return (
        <g>
          {/* Skeletal Muscle Parallel Cylindrical Fibres */}
          {[54, 112, 168].map((y, idx) => (
            <g key={idx}>
              <rect x="45" y={y - 18} width="310" height="36" rx="6" fill="#881337" fillOpacity="0.65" stroke="#fb7185" strokeWidth="2" />
              {Array.from({ length: 14 }).map((_, s) => (
                <line
                  key={s}
                  x1={62 + s * 21}
                  y1={y - 17}
                  x2={62 + s * 21}
                  y2={y + 17}
                  stroke="#fecdd3"
                  strokeOpacity="0.55"
                  strokeWidth="3"
                />
              ))}
              {/* Peripheral nuclei */}
              <ellipse cx="105" cy={y - 13} rx="9" ry="4" fill="#38bdf8" />
              <ellipse cx="265" cy={y + 13} rx="9" ry="4" fill="#38bdf8" />
            </g>
          ))}
        </g>
      );

    case 'fig-1-20':
      return (
        <g>
          {/* Cardiac Muscle Branched + Intercalated Discs */}
          <path d="M45,75 L345,75 L345,108 L240,108 L280,152 L252,168 L205,108 L45,108 Z" fill="#92400e" fillOpacity="0.65" stroke="#fbbf24" strokeWidth="2" />
          {/* Striations */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={68 + i * 22} y1="76" x2={68 + i * 22} y2="107" stroke="#fde68a" strokeOpacity="0.4" strokeWidth="2" />
          ))}
          {/* Intercalated discs */}
          <line x1="145" y1="74" x2="145" y2="109" stroke="#22d3ee" strokeWidth="4.5" />
          <line x1="262" y1="74" x2="262" y2="109" stroke="#22d3ee" strokeWidth="4.5" />
          {/* Single Central Nuclei */}
          <ellipse cx="95" cy="91" rx="10" ry="6" fill="#c084fc" />
          <ellipse cx="204" cy="91" rx="10" ry="6" fill="#c084fc" />
        </g>
      );

    case 'fig-1-21':
      return (
        <g>
          {/* Typical Neuron */}
          {/* Dendrites */}
          <path d="M98,98 L58,64 M98,104 L48,104 M98,112 L58,148 M72,76 L55,82 M72,135 L55,126" stroke="#34d399" strokeWidth="3" fill="none" />
          {/* Cell Body */}
          <circle cx="114" cy="106" r="24" fill="#0e7490" stroke="#22d3ee" strokeWidth="2.5" />
          <circle cx="114" cy="106" r="9" fill="#a855f7" />
          {/* Axon */}
          <line x1="138" y1="106" x2="345" y2="106" stroke="#38bdf8" strokeWidth="5" />
          {/* Myelin Segments */}
          {[155, 210, 265].map((mx, i) => (
            <rect key={i} x={mx} y="92" width="44" height="28" rx="10" fill="#eab308" fillOpacity="0.85" stroke="#fef08a" strokeWidth="1.5" />
          ))}
          {/* Axon terminals */}
          <path d="M340,106 L365,86 M340,106 L370,106 M340,106 L365,128" stroke="#c084fc" strokeWidth="2.5" />
        </g>
      );

    case 'ex-q3-plant-tissues':
      return (
        <g>
          {/* (a) Sclerenchyma - thick red-stained polygonal walls, narrow lumen */}
          <rect x="20" y="34" width="108" height="152" rx="8" fill="#450a0a" fillOpacity="0.3" stroke="#f87171" strokeWidth="1.4" />
          {[
            [56, 86], [92, 86], [74, 128],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <polygon
                points={`${cx},${cy - 22} ${cx + 20},${cy - 10} ${cx + 20},${cy + 10} ${cx},${cy + 22} ${cx - 20},${cy + 10} ${cx - 20},${cy - 10}`}
                fill="#991b1b"
                stroke="#f87171"
                strokeWidth="6"
              />
              <circle cx={cx} cy={cy} r="4.5" fill="#050811" />
            </g>
          ))}
          <text x="74" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="bold">(a)</text>

          {/* (b) Collenchyma - corner-thickened polygonal cells */}
          <rect x="146" y="34" width="108" height="152" rx="8" fill="#083344" fillOpacity="0.35" stroke="#22d3ee" strokeWidth="1.4" />
          {[
            [182, 86], [218, 86], [200, 128],
          ].map(([x, y], i) => (
            <g key={i}>
              <polygon
                points={`${x},${y - 20} ${x + 18},${y - 10} ${x + 18},${y + 10} ${x},${y + 20} ${x - 18},${y + 10} ${x - 18},${y - 10}`}
                fill="#0e7490"
                fillOpacity="0.45"
                stroke="#22d3ee"
                strokeWidth="2.2"
              />
              <circle cx={x} cy={y - 20} r="4.5" fill="#67e8f9" />
              <circle cx={x + 18} cy={y - 10} r="4.5" fill="#67e8f9" />
            </g>
          ))}
          <text x="200" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="bold">(b)</text>

          {/* (c) Parenchyma - thin-walled rounded cells with air spaces */}
          <rect x="272" y="34" width="108" height="152" rx="8" fill="#064e3b" fillOpacity="0.3" stroke="#34d399" strokeWidth="1.4" />
          <circle cx="308" cy="88" r="22" fill="#065f46" stroke="#34d399" strokeWidth="1.4" />
          <circle cx="348" cy="88" r="22" fill="#065f46" stroke="#34d399" strokeWidth="1.4" />
          <circle cx="328" cy="126" r="22" fill="#065f46" stroke="#34d399" strokeWidth="1.4" />
          <polygon points="322,102 334,102 328,111" fill="#050811" />
          <text x="326" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="bold">(c)</text>
        </g>
      );

    case 'ex-q5-animal-tissues':
      return (
        <g>
          {/* (a) Epithelial tissue on basement membrane */}
          <rect x="20" y="34" width="108" height="152" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.4" />
          <rect x="30" y="130" width="88" height="8" rx="2" fill="#64748b" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${34 + i * 28}, 86)`}>
              <rect x="0" y="0" width="24" height="42" rx="3" fill="#0e7490" stroke="#34d399" strokeWidth="1.4" />
              <circle cx="12" cy="24" r="4.5" fill="#c084fc" />
            </g>
          ))}
          <text x="74" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="bold">(a)</text>

          {/* (b) Nervous tissue (Neuron) */}
          <rect x="146" y="34" width="108" height="152" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
          <path d="M174,98 L156,78 M174,104 L154,104 M174,110 L158,128" stroke="#34d399" strokeWidth="2" />
          <circle cx="182" cy="104" r="12" fill="#0e7490" stroke="#22d3ee" strokeWidth="2" />
          <circle cx="182" cy="104" r="4.5" fill="#a855f7" />
          <line x1="194" y1="104" x2="244" y2="104" stroke="#38bdf8" strokeWidth="3.5" />
          <rect x="204" y="96" width="14" height="16" rx="4" fill="#eab308" />
          <rect x="223" y="96" width="14" height="16" rx="4" fill="#eab308" />
          <text x="200" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="bold">(b)</text>

          {/* (c) Cardiac muscle tissue */}
          <rect x="272" y="34" width="108" height="152" rx="8" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.4" />
          <path d="M284,84 L368,84 L368,104 L334,104 L350,130 L334,138 L314,104 L284,104 Z" fill="#92400e" stroke="#fbbf24" strokeWidth="1.8" />
          <line x1="310" y1="84" x2="310" y2="104" stroke="#22d3ee" strokeWidth="3" />
          <line x1="346" y1="84" x2="346" y2="104" stroke="#22d3ee" strokeWidth="3" />
          <ellipse cx="298" cy="94" rx="5" ry="3.5" fill="#c084fc" />
          <ellipse cx="328" cy="94" rx="5" ry="3.5" fill="#c084fc" />
          <text x="326" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="bold">(c)</text>
        </g>
      );

    case 'fig-1-22':
    default:
      return (
        <g>
          {/* 3 Neuron Types */}
          {/* Sensory (top) */}
          <line x1="45" y1="62" x2="180" y2="62" stroke="#34d399" strokeWidth="3" />
          <line x1="112" y1="62" x2="112" y2="105" stroke="#34d399" strokeWidth="2.5" />
          <circle cx="112" cy="116" r="14" fill="#0e7490" stroke="#22d3ee" strokeWidth="2" />
          {/* Interneuron (middle) */}
          <circle cx="206" cy="106" r="13" fill="#7c3aed" stroke="#c084fc" strokeWidth="2" />
          <path d="M182,106 L193,106 M219,106 L235,106" stroke="#c084fc" strokeWidth="2.5" />
          {/* Motor (bottom/right) */}
          <circle cx="290" cy="106" r="16" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
          <line x1="306" y1="106" x2="365" y2="106" stroke="#38bdf8" strokeWidth="3.5" />
        </g>
      );
  }
};

export const DiagramSVGRenderer: React.FC<DiagramSVGRendererProps> = ({
  diagram,
  showLabels,
  compact = false,
  highlightedLabelId,
  onSelectLabel,
}) => {
  const [activeLabel, setActiveLabel] = useState<DiagramLabel | null>(
    diagram.labels[0] ?? null
  );

  const displayedLabel =
    (highlightedLabelId
      ? diagram.labels.find((l) => l.id === highlightedLabelId)
      : null) ?? activeLabel;

  return (
    <div className="space-y-3">
      <div
        className={`relative w-full rounded-xl border border-white/10 bg-[#040710] overflow-hidden ${
          compact ? 'h-56' : 'h-72 sm:h-80'
        }`}
      >
        <svg
          viewBox="0 0 400 220"
          className="w-full h-full select-none"
          role="img"
          aria-label={diagram.title}
        >
          <defs>
            <pattern id={`grid-${diagram.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="220" fill={`url(#grid-${diagram.id})`} />
          {renderFigureIllustration(diagram.id)}
        </svg>

        {/* Interactive Overlay Labels */}
        {showLabels &&
          diagram.labels.map((lbl, idx) => {
            const isActive = displayedLabel?.id === lbl.id;
            return (
              <button
                key={lbl.id}
                type="button"
                onClick={() => {
                  setActiveLabel(lbl);
                  onSelectLabel?.(lbl);
                }}
                style={{ left: `${lbl.x}%`, top: `${lbl.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 border-emerald-300 z-20'
                    : 'bg-slate-950/90 text-slate-100 border-cyan-400/50 hover:border-emerald-400 z-10'
                }`}
              >
                <span className="font-mono-num mr-1 opacity-75">{idx + 1}.</span>
                {lbl.label}
              </button>
            );
          })}
      </div>

      {showLabels && displayedLabel && (
        <div className="p-3 rounded-lg bg-slate-900/80 border border-white/10 text-xs flex items-start justify-between gap-3">
          <div>
            <span className="font-semibold text-emerald-300">{displayedLabel.label}: </span>
            <span className="text-slate-300">{displayedLabel.description}</span>
          </div>
          <span className="text-[11px] font-mono-num text-slate-400 shrink-0">
            {diagram.figureNumber}
          </span>
        </div>
      )}
    </div>
  );
};
