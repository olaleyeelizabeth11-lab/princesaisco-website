// A pipe flange seen end-on, drawn in SVG.
// On load the rings draw themselves in and the bolts turn into place.
// Animation lives in globals.css and is switched off for reduced motion.

const BOLT_COUNT = 8;
const BOLT_RADIUS = 148;

function hexPoints(r) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
}

export default function FlangeHero({ className = "" }) {
  const bolts = Array.from({ length: BOLT_COUNT }, (_, i) => {
    const angle = (360 / BOLT_COUNT) * i;
    const rad = (angle * Math.PI) / 180;
    return {
      angle,
      x: (200 + Math.cos(rad) * BOLT_RADIUS).toFixed(2),
      y: (200 + Math.sin(rad) * BOLT_RADIUS).toFixed(2),
    };
  });

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label="Illustration of a steel pipe flange with eight bolts"
    >
      {/* centrelines, like an engineering drawing */}
      <g className="flange-centerlines" stroke="#a8861a" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="18 5 3 5">
        <line x1="0" y1="200" x2="400" y2="200" />
        <line x1="200" y1="0" x2="200" y2="400" />
      </g>

      {/* flange body */}
      <circle cx="200" cy="200" r="186" className="flange-fill fill-tint-400" />
      <circle
        cx="200"
        cy="200"
        r="186"
        pathLength="1"
        fill="none"
        strokeWidth="3"
        className="flange-ring stroke-gold-500"
      />

      {/* raised face and gasket ring */}
      <circle
        cx="200"
        cy="200"
        r="112"
        pathLength="1"
        fill="none"
        strokeWidth="2"
        className="flange-ring stroke-gold-400"
        style={{ animationDelay: "0.25s" }}
      />
      <circle
        cx="200"
        cy="200"
        r="92"
        pathLength="1"
        fill="none"
        strokeWidth="1.5"
        strokeOpacity="0.6"
        className="flange-ring stroke-white"
        style={{ animationDelay: "0.45s" }}
      />

      {/* pipe bore */}
      <circle cx="200" cy="200" r="70" className="flange-fill fill-tint-100" style={{ animationDelay: "0.7s" }} />
      <circle
        cx="200"
        cy="200"
        r="70"
        pathLength="1"
        fill="none"
        strokeWidth="2.5"
        className="flange-ring stroke-gold-500"
        style={{ animationDelay: "0.6s" }}
      />
      <circle
        cx="200"
        cy="200"
        r="46"
        pathLength="1"
        fill="none"
        strokeWidth="1.5"
        strokeOpacity="0.9"
        className="flange-ring stroke-tint-500"
        style={{ animationDelay: "0.9s" }}
      />

      {/* bolts */}
      <g className="flange-bolts">
        {bolts.map((b) => (
          <g key={b.angle} transform={`translate(${b.x} ${b.y}) rotate(${b.angle})`}>
            <polygon points={hexPoints(17)} className="fill-gold-500" />
            <polygon points={hexPoints(17)} fill="none" className="stroke-gold-600" strokeWidth="1.5" />
            <circle r="6.5" className="fill-tint-700" />
          </g>
        ))}
      </g>
    </svg>
  );
}
