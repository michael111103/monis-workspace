'use client'

import { DeskProduct, ChairProduct } from '@/lib/data'

interface Props {
  desk: DeskProduct | null
  chair: ChairProduct | null
  accessories: string[]
}

const CHAIR_STYLES: Record<string, { seat: string; back: string; accent: string }> = {
  'chair-mesh':      { seat: '#3B4F6B', back: '#2A3D57', accent: '#5A7A9B' },
  'chair-executive': { seat: '#2C2C2C', back: '#1A1A1A', accent: '#555' },
  'chair-gaming':    { seat: '#8B1A1A', back: '#6B1212', accent: '#CC3333' },
  'chair-stool':     { seat: '#4A90D9', back: '#357ABD', accent: '#6AAEE8' },
}

export default function WorkspacePreview({ desk, chair, accessories }: Props) {
  const hasMonitorExtra = accessories.includes('monitor-extra')
  const hasMonitorUltra = accessories.includes('monitor-ultra')
  const hasLamp = accessories.includes('lamp')
  const hasPlant = accessories.includes('plant')
  const hasKeyboard = accessories.includes('keyboard')
  const hasCoffee = accessories.includes('coffee')
  const hasBeanBag = accessories.includes('bean-bag')
  const hasFan = accessories.includes('fan')

  const cc = (chair && CHAIR_STYLES[chair.id]) || CHAIR_STYLES['chair-mesh']

  return (
    <svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="floorGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1E2A40" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0D1117" stopOpacity="0.2" />
        </radialGradient>
        <radialGradient id="screenMain" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#1E3A8A" stopOpacity="1" />
          <stop offset="100%" stopColor="#0F1629" stopOpacity="1" />
        </radialGradient>
        <radialGradient id="screenSide" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#1A4A2A" stopOpacity="1" />
          <stop offset="100%" stopColor="#0A1219" stopOpacity="1" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Floor shadow */}
      <ellipse cx="200" cy="242" rx="160" ry="20" fill="url(#floorGrad)" />

      {/* Room wall hint */}
      <rect x="50" y="70" width="300" height="130" rx="6" fill="#0D1525" opacity="0.5" />

      {/* Desk */}
      {desk ? (
        <g dangerouslySetInnerHTML={{ __html: desk.svgPath }} />
      ) : (
        <g>
          <rect x="80" y="148" width="240" height="12" rx="4" fill="#1E2235" stroke="#2A2E50" strokeWidth="1" strokeDasharray="6,3" />
          <text x="200" y="140" textAnchor="middle" fill="#3A4068" fontSize="11" fontFamily="DM Sans, sans-serif">Pick a desk ↓</text>
        </g>
      )}

      {/* Lamp glow area (behind monitors) */}
      {hasLamp && (
        <ellipse cx="316" cy="115" rx="40" ry="30" fill="url(#lampGlow)" />
      )}

      {/* Left monitor (extra/ultra) */}
      {hasMonitorUltra ? (
        <g>
          <rect x="55" y="84" width="110" height="58" rx="5" fill="#0A0E1A" stroke="#1E2840" strokeWidth="1" />
          <rect x="59" y="88" width="102" height="50" rx="3" fill="url(#screenSide)" />
          <rect x="107" y="142" width="14" height="8" rx="2" fill="#1A1E2E" />
          {/* Screen code lines */}
          <rect x="63" y="96" width="40" height="2" rx="1" fill="#2A5A3A" opacity="0.8" />
          <rect x="63" y="102" width="55" height="2" rx="1" fill="#1E4A2E" opacity="0.6" />
          <rect x="63" y="108" width="32" height="2" rx="1" fill="#2A5A3A" opacity="0.8" />
          <rect x="63" y="114" width="48" height="2" rx="1" fill="#1E3A2A" opacity="0.5" />
        </g>
      ) : hasMonitorExtra ? (
        <g>
          <rect x="62" y="88" width="88" height="54" rx="4" fill="#0A0E1A" stroke="#1E2840" strokeWidth="1" />
          <rect x="66" y="92" width="80" height="46" rx="2" fill="url(#screenSide)" />
          <rect x="102" y="142" width="12" height="7" rx="2" fill="#1A1E2E" />
          <rect x="70" y="100" width="36" height="2" rx="1" fill="#2A5A3A" opacity="0.7" />
          <rect x="70" y="106" width="50" height="2" rx="1" fill="#1E4A2E" opacity="0.5" />
          <rect x="70" y="112" width="28" height="2" rx="1" fill="#2A5A3A" opacity="0.7" />
        </g>
      ) : null}

      {/* Main center monitor */}
      <g filter={hasLamp ? 'url(#glow)' : undefined}>
        <rect x="158" y="80" width="84" height="56" rx="5" fill="#0A0E1A" stroke="#1E2840" strokeWidth="1" />
        <rect x="162" y="84" width="76" height="48" rx="3" fill="url(#screenMain)" />
        <rect x="194" y="136" width="12" height="9" rx="2" fill="#1A1E2E" />
        <rect x="182" y="143" width="36" height="4" rx="2" fill="#1A1E2E" />
        {/* Screen UI hint */}
        <rect x="166" y="90" width="68" height="2" rx="1" fill="#3A5A9A" opacity="0.6" />
        <rect x="166" y="96" width="42" height="2" rx="1" fill="#2A4A7A" opacity="0.5" />
        <rect x="166" y="102" width="58" height="2" rx="1" fill="#3A5A9A" opacity="0.4" />
        <circle cx="192" cy="114" r="8" fill="#1A3A6A" opacity="0.5" />
        <circle cx="208" cy="114" r="8" fill="#1A3A6A" opacity="0.3" />
      </g>

      {/* Lamp */}
      {hasLamp && (
        <g>
          <line x1="298" y1="148" x2="298" y2="112" stroke="#888" strokeWidth="2.5" />
          <line x1="298" y1="112" x2="318" y2="100" stroke="#888" strokeWidth="2" />
          <ellipse cx="324" cy="97" rx="14" ry="7" fill="#FFD700" opacity="0.95" />
          <ellipse cx="324" cy="97" rx="24" ry="14" fill="#FFD700" opacity="0.15" />
          <rect x="296" y="146" width="6" height="6" rx="1" fill="#666" />
        </g>
      )}

      {/* Plant */}
      {hasPlant && (
        <g>
          <rect x="48" y="148" width="18" height="16" rx="3" fill="#5C3D28" />
          <rect x="51" y="146" width="12" height="4" rx="1" fill="#4A3020" />
          <ellipse cx="57" cy="140" rx="13" ry="15" fill="#2D5A27" />
          <ellipse cx="50" cy="135" rx="9" ry="11" fill="#3A7A32" />
          <ellipse cx="65" cy="133" rx="10" ry="12" fill="#2D6827" />
          <ellipse cx="57" cy="128" rx="7" ry="9" fill="#4A8A40" />
        </g>
      )}

      {/* Keyboard */}
      {hasKeyboard ? (
        <g>
          <rect x="156" y="152" width="88" height="18" rx="3" fill="#1A1E30" stroke="#2A3050" strokeWidth="1" />
          {/* RGB hint */}
          <rect x="160" y="155" width="8" height="5" rx="1" fill="#FF4466" opacity="0.6" />
          <rect x="170" y="155" width="8" height="5" rx="1" fill="#44FFAA" opacity="0.6" />
          <rect x="180" y="155" width="8" height="5" rx="1" fill="#4488FF" opacity="0.6" />
          <rect x="160" y="162" width="76" height="5" rx="1" fill="#141828" />
        </g>
      ) : (
        <rect x="162" y="153" width="76" height="14" rx="2" fill="#161A28" stroke="#2A2E40" strokeWidth="1" />
      )}

      {/* Mouse hint */}
      <rect x="253" y="153" width="16" height="22" rx="6" fill="#1E2235" stroke="#2A2E45" strokeWidth="1" />
      <rect x="260" y="153" width="1" height="10" rx="0.5" fill="#2A3050" />

      {/* Coffee */}
      {hasCoffee && (
        <g>
          <rect x="318" y="148" width="26" height="20" rx="4" fill="#3A2010" />
          <rect x="318" y="148" width="26" height="8" rx="4" fill="#4A3020" />
          <text x="331" y="162" textAnchor="middle" fontSize="14">☕</text>
        </g>
      )}

      {/* Fan */}
      {hasFan && (
        <g>
          <circle cx="345" cy="130" r="14" fill="#1A2035" stroke="#2A3050" strokeWidth="1" />
          <circle cx="345" cy="130" r="8" fill="#141828" />
          <circle cx="345" cy="130" r="3" fill="#F5C842" opacity="0.8" />
          <line x1="345" y1="118" x2="345" y2="142" stroke="#2A3A5A" strokeWidth="1.5" />
          <line x1="333" y1="130" x2="357" y2="130" stroke="#2A3A5A" strokeWidth="1.5" />
          <rect x="343" y="144" width="4" height="12" rx="2" fill="#1E2235" />
        </g>
      )}

      {/* Chair */}
      {chair ? (
        <g>
          <rect x="174" y="194" width="52" height="44" rx="9" fill={cc.back} />
          <rect x="177" y="196" width="46" height="8" rx="4" fill={cc.accent} opacity="0.35" />
          <rect x="167" y="228" width="66" height="20" rx="7" fill={cc.seat} />
          <rect x="158" y="230" width="12" height="14" rx="4" fill={cc.accent} opacity="0.7" />
          <rect x="230" y="230" width="12" height="14" rx="4" fill={cc.accent} opacity="0.7" />
          <rect x="196" y="248" width="8" height="16" rx="3" fill="#222" />
          <ellipse cx="184" cy="267" rx="14" ry="5" fill="#191C28" />
          <ellipse cx="216" cy="267" rx="14" ry="5" fill="#191C28" />
          <ellipse cx="200" cy="270" rx="8" ry="3" fill="#111" opacity="0.5" />
        </g>
      ) : (
        <g>
          <rect x="174" y="198" width="52" height="40" rx="9" fill="#1A1E30" stroke="#2A2E50" strokeWidth="1" strokeDasharray="5,3" />
          <text x="200" y="222" textAnchor="middle" fill="#3A4068" fontSize="10" fontFamily="DM Sans, sans-serif">Chair</text>
        </g>
      )}

      {/* Bean bag (side) */}
      {hasBeanBag && (
        <g>
          <ellipse cx="355" cy="248" rx="30" ry="18" fill="#C84B31" opacity="0.85" />
          <ellipse cx="355" cy="242" rx="20" ry="12" fill="#D45A3A" opacity="0.7" />
        </g>
      )}
    </svg>
  )
}
