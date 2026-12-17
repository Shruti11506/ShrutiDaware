/**
 * An Earth-observation diagram drawn in SVG: a coordinate graticule, a
 * satellite ground track with its imaging swath, one scene footprint and
 * an analysis reticle. It's an illustration of the domain, labelled as one,
 * never a picture of real data or model output.
 *
 * The scan line inside the footprint is the only continuous motion and is
 * switched off under prefers-reduced-motion.
 */
export function GeoField({
  className = "",
  showLabels = true,
}: {
  className?: string;
  showLabels?: boolean;
}) {
  const lats = [0, 1, 2, 3, 4];
  const lons = [0, 1, 2, 3, 4];
  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      role="img"
      aria-label="Illustration: a coordinate grid with a satellite ground track, its imaging swath and one scene footprint under analysis"
    >
      <defs>
        <clipPath id="geo-footprint">
          <polygon points="250,170 420,215 380,370 210,325" />
        </clipPath>
        <linearGradient id="geo-scan" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e3313c" stopOpacity="0" />
          <stop offset="0.85" stopColor="#e3313c" stopOpacity="0.28" />
          <stop offset="1" stopColor="#e3313c" stopOpacity="0.9" />
        </linearGradient>
        <pattern id="geo-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#ece6d9" strokeOpacity="0.14" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Graticule */}
      <g stroke="#ece6d9" strokeOpacity="0.12" strokeWidth="1">
        {lats.map((i) => (
          <line key={`lat${i}`} x1="40" x2="560" y1={60 + i * 120} y2={60 + i * 120} />
        ))}
        {lons.map((i) => (
          <line key={`lon${i}`} y1="40" y2="560" x1={60 + i * 120} x2={60 + i * 120} />
        ))}
      </g>
      {showLabels && (
        <g fill="#a39d86" fontSize="11" style={{ fontVariationSettings: '"wdth" 100' }}>
          {lats.map((i) => (
            <text key={`latl${i}`} x="44" y={56 + i * 120}>
              {20 - i * 0.5}°N
            </text>
          ))}
          {lons.slice(1).map((i) => (
            <text key={`lonl${i}`} x={64 + i * 120} y="578">
              {76 + i * 0.5}°E
            </text>
          ))}
        </g>
      )}

      {/* Ground track and swath */}
      <polygon points="150,40 260,40 470,560 360,560" fill="url(#geo-hatch)" />
      <line x1="205" y1="40" x2="415" y2="560" stroke="#ece6d9" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="6 6" />

      {/* Scene footprint */}
      <polygon points="250,170 420,215 380,370 210,325" fill="#ece6d9" fillOpacity="0.06" stroke="#ece6d9" strokeOpacity="0.85" strokeWidth="1.5" />
      <g clipPath="url(#geo-footprint)">
        <rect className="geo-scan" x="200" y="120" width="240" height="70" fill="url(#geo-scan)" />
      </g>

      {/* Analysis reticle */}
      <g stroke="#e3313c" strokeWidth="2" fill="none">
        <rect x="290" y="240" width="62" height="48" />
        <path d="M282 232h12M282 232v12M360 232h-12M360 232v12M282 296h12M282 296v-12M360 296h-12M360 296v-12" />
      </g>

      {showLabels && (
        <g fontSize="12" style={{ fontVariationSettings: '"wdth" 100' }}>
          <line x1="352" y1="264" x2="470" y2="264" stroke="#e3313c" strokeWidth="1" />
          <text x="476" y="268" fill="#e3313c">Region asked about</text>
          <line x1="420" y1="215" x2="470" y2="150" stroke="#ece6d9" strokeOpacity="0.6" strokeWidth="1" />
          <text x="476" y="146" fill="#ece6d9" fillOpacity="0.8">Scene footprint</text>
          <text x="376" y="424" fill="#ece6d9" fillOpacity="0.6" transform="rotate(68 376 424)">
            Ground track
          </text>
        </g>
      )}
    </svg>
  );
}
