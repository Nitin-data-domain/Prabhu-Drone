import React from 'react';

/* ============================================================
   DRONE ANIMATION COMPONENTS
   All animations built with CSS keyframes + SVG — no external deps
   ============================================================ */

/* ---- Shared keyframe styles injected once ---- */
const KEYFRAMES = `
@keyframes drone-hover {
  0%,100% { transform: translateY(0px); }
  50%      { transform: translateY(-10px); }
}
@keyframes drone-fly {
  0%   { transform: translateX(-120px) translateY(0px); }
  25%  { transform: translateX(0px)    translateY(-14px); }
  50%  { transform: translateX(120px)  translateY(0px); }
  75%  { transform: translateX(0px)    translateY(14px); }
  100% { transform: translateX(-120px) translateY(0px); }
}
@keyframes spin-cw  { to { transform: rotate(360deg);  } }
@keyframes spin-ccw { to { transform: rotate(-360deg); } }
@keyframes radar-ring {
  0%   { r: 18; opacity: 0.8; stroke-width: 2; }
  100% { r: 52; opacity: 0;   stroke-width: 0.5; }
}
@keyframes signal-pulse {
  0%,100% { opacity: 0.2; }
  50%     { opacity: 1;   }
}
@keyframes shadow-scale {
  0%,100% { rx: 22; ry: 5; opacity: 0.35; }
  50%     { rx: 16; ry: 3; opacity: 0.2;  }
}
@keyframes scan-beam {
  0%   { transform: rotate(0deg);   opacity: 0.7; }
  100% { transform: rotate(360deg); opacity: 0.7; }
}
@keyframes blink {
  0%,100% { opacity: 1; }
  50%     { opacity: 0; }
}
@keyframes trail-fade {
  0%   { opacity: 0.6; transform: scaleX(1);   }
  100% { opacity: 0;   transform: scaleX(0.2); }
}
@keyframes drone-patrol {
  0%   { transform: translateX(0px)   translateY(0px)  rotate(0deg);  }
  20%  { transform: translateX(60px)  translateY(-20px) rotate(5deg); }
  40%  { transform: translateX(80px)  translateY(10px)  rotate(-3deg); }
  60%  { transform: translateX(20px)  translateY(30px)  rotate(2deg); }
  80%  { transform: translateX(-40px) translateY(5px)   rotate(-4deg); }
  100% { transform: translateX(0px)   translateY(0px)  rotate(0deg);  }
}
`;

let keyframesInjected = false;
function injectKeyframes() {
  if (keyframesInjected) return;
  const style = document.createElement('style');
  style.textContent = KEYFRAMES;
  document.head.appendChild(style);
  keyframesInjected = true;
}

/* ============================================================
   1. HOVERING DRONE  — For hero sections
   ============================================================ */
export function HoveringDrone({ size = 200, color = '#00AEEF', darkColor = '#0F1740', showShadow = true, showSignal = true }) {
  injectKeyframes();
  const cx = size / 2;
  const cy = size / 2 - 10;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-label="Animated hovering drone"
      style={{ display: 'block', overflow: 'visible' }}
    >
      {/* Ground shadow */}
      {showShadow && (
        <ellipse cx={cx} cy={size - 14} rx="22" ry="5" fill="rgba(0,0,0,0.3)"
          style={{ animation: 'shadow-scale 2s ease-in-out infinite' }} />
      )}

      {/* Signal rings */}
      {showSignal && [0, 0.5, 1].map(delay => (
        <circle key={delay} cx={cx} cy={cy} r="18" fill="none"
          stroke={color} strokeWidth="1.5"
          style={{ animation: `radar-ring 2s ${delay}s ease-out infinite`, transformOrigin: `${cx}px ${cy}px` }} />
      ))}

      {/* Drone body — hovers up/down */}
      <g style={{ animation: 'drone-hover 2s ease-in-out infinite', transformOrigin: `${cx}px ${cy}px` }}>

        {/* Arm NW */}
        <line x1={cx - 10} y1={cy - 8} x2={cx - 30} y2={cy - 22} stroke={darkColor} strokeWidth="3" strokeLinecap="round" />
        {/* Arm NE */}
        <line x1={cx + 10} y1={cy - 8} x2={cx + 30} y2={cy - 22} stroke={darkColor} strokeWidth="3" strokeLinecap="round" />
        {/* Arm SW */}
        <line x1={cx - 10} y1={cy + 8} x2={cx - 30} y2={cy + 22} stroke={darkColor} strokeWidth="3" strokeLinecap="round" />
        {/* Arm SE */}
        <line x1={cx + 10} y1={cy + 8} x2={cx + 30} y2={cy + 22} stroke={darkColor} strokeWidth="3" strokeLinecap="round" />

        {/* Motor mounts */}
        {[[cx - 30, cy - 22], [cx + 30, cy - 22], [cx - 30, cy + 22], [cx + 30, cy + 22]].map(([mx, my], i) => (
          <circle key={i} cx={mx} cy={my} r="5" fill={darkColor} />
        ))}

        {/* Propellers */}
        {[[cx - 30, cy - 22, 1], [cx + 30, cy - 22, -1], [cx - 30, cy + 22, -1], [cx + 30, cy + 22, 1]].map(([mx, my, dir], i) => (
          <g key={i} style={{ animation: `${dir > 0 ? 'spin-cw' : 'spin-ccw'} 0.15s linear infinite`, transformOrigin: `${mx}px ${my}px` }}>
            <ellipse cx={mx} cy={my} rx="14" ry="2.5" fill={color} opacity="0.85" />
          </g>
        ))}

        {/* Body hull */}
        <ellipse cx={cx} cy={cy} rx="16" ry="9" fill={darkColor} />
        <ellipse cx={cx} cy={cy} rx="14" ry="7" fill={color} opacity="0.25" />

        {/* Camera gimbal */}
        <circle cx={cx} cy={cy + 12} r="5" fill={darkColor} />
        <circle cx={cx} cy={cy + 12} r="3" fill={color} opacity="0.8" />

        {/* LED indicators */}
        <circle cx={cx - 7} cy={cy} r="2" fill="#ff4444"
          style={{ animation: 'blink 1s 0.2s ease-in-out infinite' }} />
        <circle cx={cx + 7} cy={cy} r="2" fill="#44ff88"
          style={{ animation: 'blink 1s ease-in-out infinite' }} />
      </g>
    </svg>
  );
}

/* ============================================================
   2. FLYING DRONE  — Moves in orbit, great for empty states
   ============================================================ */
export function FlyingDrone({ size = 260, color = '#00AEEF', darkColor = '#0F1740' }) {
  injectKeyframes();
  const cx = size / 2;
  const cy = size / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label="Flying drone animation" style={{ display: 'block', overflow: 'visible' }}>
      {/* Orbit path (decorative) */}
      <ellipse cx={cx} cy={cy} rx="110" ry="50" fill="none" stroke={color} strokeWidth="0.5" strokeDasharray="4 8" opacity="0.25" />

      <g style={{ animation: 'drone-fly 5s ease-in-out infinite', transformOrigin: `${cx}px ${cy}px` }}>
        {/* Trail */}
        <rect x={cx - 60} y={cy - 1} width="55" height="2" rx="1" fill={color} opacity="0.3"
          style={{ animation: 'trail-fade 0.8s ease-out infinite', transformOrigin: `${cx - 5}px ${cy}px` }} />

        {/* Arms */}
        {[[-28, -18], [28, -18], [-28, 18], [28, 18]].map(([dx, dy], i) => (
          <line key={i} x1={cx} y1={cy} x2={cx + dx} y2={cy + dy} stroke={darkColor} strokeWidth="2.5" strokeLinecap="round" />
        ))}

        {/* Propellers */}
        {[[-28, -18, 1], [28, -18, -1], [-28, 18, -1], [28, 18, 1]].map(([dx, dy, dir], i) => (
          <g key={i} style={{ animation: `${dir > 0 ? 'spin-cw' : 'spin-ccw'} 0.12s linear infinite`, transformOrigin: `${cx + dx}px ${cy + dy}px` }}>
            <ellipse cx={cx + dx} cy={cy + dy} rx="13" ry="2" fill={color} opacity="0.9" />
          </g>
        ))}

        {/* Motor dots */}
        {[[-28, -18], [28, -18], [-28, 18], [28, 18]].map(([dx, dy], i) => (
          <circle key={i} cx={cx + dx} cy={cy + dy} r="4" fill={darkColor} />
        ))}

        {/* Body */}
        <ellipse cx={cx} cy={cy} rx="14" ry="8" fill={darkColor} />
        <ellipse cx={cx} cy={cy} rx="11" ry="5" fill={color} opacity="0.2" />

        {/* Camera */}
        <circle cx={cx} cy={cy + 11} r="4" fill={darkColor} />
        <circle cx={cx} cy={cy + 11} r="2.5" fill={color} opacity="0.7" />
      </g>
    </svg>
  );
}

/* ============================================================
   3. RADAR / SCAN DRONE  — For UAV Testing / Surveillance sections
   ============================================================ */
export function RadarDrone({ size = 220, color = '#00AEEF', darkColor = '#0F1740', bgColor = 'transparent' }) {
  injectKeyframes();
  const cx = size / 2;
  const cy = size / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label="Radar scanning drone" style={{ display: 'block' }}>
      {/* Background circle */}
      <circle cx={cx} cy={cy} r={size / 2 - 4} fill={bgColor} stroke={color} strokeWidth="0.5" opacity="0.2" />

      {/* Grid lines */}
      {[0.3, 0.55, 0.8].map((r, i) => (
        <circle key={i} cx={cx} cy={cy} r={(size / 2 - 4) * r} fill="none" stroke={color} strokeWidth="0.4" opacity="0.2" />
      ))}
      <line x1={cx} y1={6} x2={cx} y2={size - 6} stroke={color} strokeWidth="0.4" opacity="0.2" />
      <line x1={6} y1={cy} x2={size - 6} y2={cy} stroke={color} strokeWidth="0.4" opacity="0.2" />

      {/* Scanning beam */}
      <g style={{ animation: 'scan-beam 3s linear infinite', transformOrigin: `${cx}px ${cy}px` }}>
        <path d={`M ${cx} ${cy} L ${cx} 10 A ${cy - 10} ${cy - 10} 0 0 1 ${cx + (cy - 10)} ${cy}`}
          fill={color} opacity="0.15" />
        <line x1={cx} y1={cy} x2={cx} y2={10} stroke={color} strokeWidth="1.5" opacity="0.7" />
      </g>

      {/* Blip dots */}
      {[[0.38, 0.28], [0.7, 0.6], [0.55, 0.72]].map(([rx, ry], i) => (
        <circle key={i} cx={cx + (rx - 0.5) * (size - 20)} cy={cy + (ry - 0.5) * (size - 20)}
          r="3.5" fill={color}
          style={{ animation: `signal-pulse 1.5s ${i * 0.5}s ease-in-out infinite` }} />
      ))}

      {/* Drone center (hovering) */}
      <g style={{ animation: 'drone-hover 2.5s ease-in-out infinite', transformOrigin: `${cx}px ${cy}px` }}>
        {[[-14, -10], [14, -10], [-14, 10], [14, 10]].map(([dx, dy], i) => (
          <line key={i} x1={cx} y1={cy} x2={cx + dx} y2={cy + dy} stroke={darkColor} strokeWidth="2" strokeLinecap="round" />
        ))}
        {[[-14, -10, 1], [14, -10, -1], [-14, 10, -1], [14, 10, 1]].map(([dx, dy, dir], i) => (
          <g key={i} style={{ animation: `${dir > 0 ? 'spin-cw' : 'spin-ccw'} 0.14s linear infinite`, transformOrigin: `${cx + dx}px ${cy + dy}px` }}>
            <ellipse cx={cx + dx} cy={cy + dy} rx="9" ry="1.8" fill={color} opacity="0.9" />
          </g>
        ))}
        <circle cx={cx} cy={cy} r="3" fill={darkColor} />
        {[[-14, -10], [14, -10], [-14, 10], [14, 10]].map(([dx, dy], i) => (
          <circle key={i} cx={cx + dx} cy={cy + dy} r="3" fill={darkColor} />
        ))}
      </g>
    </svg>
  );
}

/* ============================================================
   4. PATROL DRONE  — Larger, organic movement
   ============================================================ */
export function PatrolDrone({ size = 180, color = '#00AEEF', darkColor = '#1e3580' }) {
  injectKeyframes();
  const cx = size / 2;
  const cy = size / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label="Patrol drone animation" style={{ display: 'block', overflow: 'visible' }}>
      <g style={{ animation: 'drone-patrol 8s ease-in-out infinite', transformOrigin: `${cx}px ${cy}px` }}>
        {/* Glow */}
        <circle cx={cx} cy={cy} r="28" fill={color} opacity="0.07" />
        {/* Arms */}
        {[[-22, -16, 1], [22, -16, -1], [-22, 16, -1], [22, 16, 1]].map(([dx, dy, dir], i) => (
          <g key={i}>
            <line x1={cx} y1={cy} x2={cx + dx} y2={cy + dy} stroke={darkColor} strokeWidth="3" strokeLinecap="round" />
            <circle cx={cx + dx} cy={cy + dy} r="4.5" fill={darkColor} />
            <g style={{ animation: `${dir > 0 ? 'spin-cw' : 'spin-ccw'} 0.13s linear infinite`, transformOrigin: `${cx + dx}px ${cy + dy}px` }}>
              <ellipse cx={cx + dx} cy={cy + dy} rx="12" ry="2.2" fill={color} opacity="0.9" />
            </g>
          </g>
        ))}
        {/* Body */}
        <ellipse cx={cx} cy={cy} rx="15" ry="9" fill={darkColor} />
        <ellipse cx={cx} cy={cy} rx="12" ry="6" fill={color} opacity="0.3" />
        {/* Camera */}
        <circle cx={cx} cy={cy + 12} r="5" fill={darkColor} />
        <circle cx={cx} cy={cy + 12} r="3" fill={color} opacity="0.85" />
        {/* LEDs */}
        <circle cx={cx - 6} cy={cy} r="2" fill="#ff4444"
          style={{ animation: 'blink 0.8s ease-in-out infinite' }} />
        <circle cx={cx + 6} cy={cy} r="2" fill="#44ffaa"
          style={{ animation: 'blink 0.8s 0.4s ease-in-out infinite' }} />
      </g>
    </svg>
  );
}

export default { HoveringDrone, FlyingDrone, RadarDrone, PatrolDrone };
