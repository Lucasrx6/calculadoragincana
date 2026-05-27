const COLORS = [
  '#FF2A54', '#FFD700', '#00FFA3',
  '#D9183B', '#FF2A54', '#FFD700',
  '#00FFA3', '#FF2A54', '#D9183B',
  '#FFD700', '#00FFA3', '#FF2A54',
  '#FFD700', '#D9183B',
];

const FLAG_WIDTH = 22;
const FLAG_HEIGHT = 38;
const ROPE_Y = 14;
const TOTAL_WIDTH = 900;
const NUM_FLAGS = 14;
const SPACING = TOTAL_WIDTH / (NUM_FLAGS + 1);

export default function BandeirinhasSVG() {
  return (
    <svg
      viewBox={`0 0 ${TOTAL_WIDTH} 62`}
      xmlns="http://www.w3.org/2000/svg"
      className="w-full block drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]"
      aria-hidden="true"
    >
      {/* Rope */}
      <path
        d={`M0,${ROPE_Y} Q${TOTAL_WIDTH * 0.25},${ROPE_Y + 6} ${TOTAL_WIDTH * 0.5},${ROPE_Y} Q${TOTAL_WIDTH * 0.75},${ROPE_Y - 4} ${TOTAL_WIDTH},${ROPE_Y + 3}`}
        stroke="rgba(255,255,255,0.2)"
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Flags */}
      {COLORS.slice(0, NUM_FLAGS).map((color, i) => {
        const cx = SPACING * (i + 1);
        const delay = i * 0.22;
        return (
          <polygon
            key={i}
            points={`${cx - FLAG_WIDTH / 2},${ROPE_Y} ${cx + FLAG_WIDTH / 2},${ROPE_Y} ${cx},${ROPE_Y + FLAG_HEIGHT}`}
            fill={color}
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'top center',
              animation: `sway 3s ease-in-out infinite`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}

      {/* Knot dots on rope */}
      {COLORS.slice(0, NUM_FLAGS).map((_, i) => {
        const cx = SPACING * (i + 1);
        return (
          <circle key={`dot-${i}`} cx={cx} cy={ROPE_Y} r="2" fill="rgba(255,255,255,0.4)" />
        );
      })}
    </svg>
  );
}
