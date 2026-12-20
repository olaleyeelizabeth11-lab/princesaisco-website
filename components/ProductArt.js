// Simple line illustrations used until real product photos are added.
// `type` is a category id from lib/products.js.

function Pipe() {
  return (
    <>
      <path d="M30 36H168A14 34 0 0 1 168 104H30Z" className="fill-tint-500" />
      <line x1="34" y1="48" x2="166" y2="48" stroke="white" strokeOpacity="0.25" strokeWidth="3" />
      <ellipse cx="30" cy="70" rx="14" ry="34" className="fill-tint-400 stroke-gold-500" strokeWidth="2.5" />
      <ellipse cx="30" cy="70" rx="8" ry="22" className="fill-tint-700" />
    </>
  );
}

function Fitting() {
  return (
    <>
      <path d="M30 112H88A42 42 0 0 0 130 70V24" fill="none" className="stroke-tint-500" strokeWidth="30" />
      <rect x="24" y="94" width="9" height="36" className="fill-gold-500" />
      <rect x="112" y="16" width="36" height="9" className="fill-gold-500" />
    </>
  );
}

function AirValve() {
  return (
    <>
      <rect x="86" y="118" width="28" height="16" className="fill-tint-500" />
      <rect x="54" y="108" width="92" height="10" className="fill-gold-500" />
      <rect x="68" y="68" width="64" height="42" rx="6" className="fill-tint-500" />
      <path d="M62 68A38 38 0 0 1 138 68Z" className="fill-tint-400 stroke-gold-500" strokeWidth="2.5" />
      <rect x="93" y="16" width="14" height="16" className="fill-gold-500" />
      <rect x="88" y="12" width="24" height="6" className="fill-gold-600" />
    </>
  );
}

function ButterflyValve() {
  return (
    <>
      <rect x="92" y="12" width="16" height="30" className="fill-tint-500" />
      <rect x="66" y="6" width="68" height="9" rx="3" className="fill-gold-500" />
      <circle cx="100" cy="82" r="50" className="fill-tint-500 stroke-gold-500" strokeWidth="3" />
      <circle cx="100" cy="82" r="38" className="fill-tint-700" />
      <ellipse cx="100" cy="82" rx="13" ry="36" className="fill-gold-500" />
      <circle cx="100" cy="37" r="3.5" className="fill-gold-400" />
      <circle cx="100" cy="127" r="3.5" className="fill-gold-400" />
      <circle cx="55" cy="82" r="3.5" className="fill-gold-400" />
      <circle cx="145" cy="82" r="3.5" className="fill-gold-400" />
    </>
  );
}

function Coupling() {
  return (
    <>
      <rect x="12" y="54" width="56" height="32" className="fill-tint-400" />
      <rect x="132" y="54" width="56" height="32" className="fill-tint-400" />
      <rect x="62" y="42" width="76" height="56" rx="6" className="fill-tint-500 stroke-gold-500" strokeWidth="2.5" />
      <rect x="58" y="38" width="9" height="64" className="fill-gold-500" />
      <rect x="133" y="38" width="9" height="64" className="fill-gold-500" />
      <rect x="80" y="32" width="9" height="10" className="fill-gold-400" />
      <rect x="111" y="32" width="9" height="10" className="fill-gold-400" />
      <rect x="80" y="98" width="9" height="10" className="fill-gold-400" />
      <rect x="111" y="98" width="9" height="10" className="fill-gold-400" />
    </>
  );
}

const art = {
  pipes: Pipe,
  fittings: Fitting,
  "air-valves": AirValve,
  "butterfly-valves": ButterflyValve,
  couplings: Coupling,
};

export default function ProductArt({ type, className = "" }) {
  const Shape = art[type] || Pipe;
  return (
    <svg
      viewBox="0 0 200 140"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <Shape />
    </svg>
  );
}
