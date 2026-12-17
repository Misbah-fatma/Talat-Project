// Line drawings used wherever a real photograph has not been supplied yet.
const B = '#F4EEE2', C = '#D9B465'
const Grid = () => (
  <g stroke={B} strokeOpacity=".06" strokeWidth="1">
    {Array.from({ length: 17 }, (_, i) => <line key={'v' + i} x1={i * 50} y1="0" x2={i * 50} y2="600" />)}
    {Array.from({ length: 13 }, (_, i) => <line key={'h' + i} x1="0" y1={i * 50} x2="800" y2={i * 50} />)}
  </g>
)
const draw = { pathLength: 1, strokeDasharray: 1, className: 'draw' }
const Water = ({ y = 470 }) => (
  <g fill="none" stroke={B} strokeOpacity=".35" strokeWidth="2">
    {[0, 1, 2].map(i => <path key={i} d={`M40 ${y + i * 26} q30 -12 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0`} strokeOpacity={.35 - i * .1} />)}
  </g>
)

const scenes = {
  ship: () => (
    <g fill="none" stroke={B} strokeOpacity=".8" strokeWidth="3" strokeLinejoin="round">
      <path {...draw} d="M90 400 H690 L640 460 H150 Z" />
      {[0, 1, 2, 3, 4, 5, 6].map(i => [0, 1, 2].map(r => <rect key={i + '-' + r} x={170 + i * 62} y={340 - r * 44} width="56" height="40" strokeOpacity={.55 + r * .1} />))}
      <path {...draw} d="M600 400 V250 H660 V400" /><line x1="610" y1="280" x2="650" y2="280" /><line x1="630" y1="250" x2="630" y2="200" />
      <path d="M150 460 L120 410" stroke={C} strokeWidth="2" />
      <Water y={490} />
    </g>
  ),
  containers: () => (
    <g fill="none" stroke={B} strokeOpacity=".8" strokeWidth="3">
      {[[110, 420], [300, 420], [490, 420], [205, 330], [395, 330], [300, 240]].map(([x, y], i) => (
        <g key={i}>
          <rect {...draw} x={x} y={y} width="180" height="84" />
          {Array.from({ length: 8 }, (_, k) => <line key={k} x1={x + 20 + k * 20} y1={y + 10} x2={x + 20 + k * 20} y2={y + 74} strokeOpacity=".35" strokeWidth="2" />)}
        </g>
      ))}
      <line x1="80" y1="520" x2="720" y2="520" stroke={C} strokeWidth="2" />
      <path d="M300 240 V140 H500 V240 M400 140 V100" strokeOpacity=".5" strokeDasharray="8 8" />
    </g>
  ),
  globe: () => (
    <g fill="none" stroke={B} strokeOpacity=".75" strokeWidth="3">
      <circle {...draw} cx="400" cy="300" r="200" />
      <ellipse cx="400" cy="300" rx="80" ry="200" strokeOpacity=".45" /><ellipse cx="400" cy="300" rx="150" ry="200" strokeOpacity=".35" />
      <line x1="200" y1="300" x2="600" y2="300" strokeOpacity=".45" />
      <path d="M228 200 H572 M228 400 H572" strokeOpacity=".35" />
      <path d="M260 380 Q400 150 560 230" stroke={C} strokeWidth="2.5" strokeDasharray="10 10" className="flow" />
      <circle cx="260" cy="380" r="8" fill={C} stroke="none" /><circle cx="560" cy="230" r="8" fill={C} stroke="none" />
    </g>
  ),
  port: () => (
    <g fill="none" stroke={B} strokeOpacity=".8" strokeWidth="3" strokeLinejoin="round">
      <path {...draw} d="M470 470 V150 M560 470 V150 M440 150 H740 M470 230 L560 150 M560 230 L470 150" />
      <path d="M440 150 L400 175 M740 150 V170" strokeOpacity=".6" />
      <rect x="610" y="170" width="40" height="26" stroke={C} strokeWidth="2" /><line x1="630" y1="196" x2="630" y2="300" stroke={C} strokeWidth="2" />
      <rect x="600" y="300" width="60" height="34" strokeOpacity=".6" />
      {[0, 1, 2, 3].map(i => <rect key={i} x={90 + i * 84} y="420" width="78" height="50" strokeOpacity=".6" />)}
      {[0, 1].map(i => <rect key={'t' + i} x={132 + i * 84} y="366" width="78" height="50" strokeOpacity=".45" />)}
      <line x1="60" y1="470" x2="760" y2="470" />
      <Water y={505} />
    </g>
  ),
}

export default function ArchArt({ kind = 'ship', caption }) {
  const Scene = scenes[kind] || scenes.ship
  return (
    <svg className="archart" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label={caption || 'Line drawing'}>
      <rect width="800" height="600" fill="#2f221b" /><Grid /><Scene />
      {[[30, 30], [770, 30], [30, 570], [770, 570]].map(([x, y], i) => <path key={i} d={`M${x - 10} ${y} H${x + 10} M${x} ${y - 10} V${y + 10}`} stroke={B} strokeOpacity=".35" />)}
      {caption && <text x="400" y="585" textAnchor="middle" fill={B} fillOpacity=".4" fontSize="11" letterSpacing="3" fontFamily="Montserrat, sans-serif">{caption.toUpperCase()}</text>}
    </svg>
  )
}
