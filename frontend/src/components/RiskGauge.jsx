/**
 * RiskGauge — animated semicircular gauge displaying risk score
 * Props:
 *   score     {number} 0–1     — risk score from ML model
 *   disease   {string}         — predicted disease name
 *   confidence {number} 0–100  — confidence percentage
 */
const RiskGauge = ({ score = 0, disease = 'N/A', confidence = 0 }) => {
  const pct = Math.min(Math.max(score, 0), 1);

  // Color thresholds
  const color =
    pct < 0.3
      ? 'var(--color-success)'
      : pct < 0.6
      ? 'var(--color-warning)'
      : 'var(--color-danger)';

  const label = pct < 0.3 ? 'Low Risk' : pct < 0.6 ? 'Moderate Risk' : 'High Risk';

  // SVG arc calculation
  const R = 70;
  const CX = 90;
  const CY = 90;
  const startAngle = 180;
  const endAngle   = 180 + pct * 180;

  const toRad  = (deg) => (deg * Math.PI) / 180;
  const startX = CX + R * Math.cos(toRad(startAngle));
  const startY = CY + R * Math.sin(toRad(startAngle));
  const endX   = CX + R * Math.cos(toRad(endAngle));
  const endY   = CY + R * Math.sin(toRad(endAngle));
  const largeArc = pct > 0.5 ? 1 : 0;

  const trackPath = `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`;
  const fillPath  = `M ${startX} ${startY} A ${R} ${R} 0 ${largeArc} 1 ${endX} ${endY}`;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        padding: '1.5rem',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-xl)',
      }}
    >
      <svg width="180" height="100" viewBox="0 0 180 100" aria-label={`Risk score: ${Math.round(pct * 100)}%`}>
        {/* Track */}
        <path d={trackPath} fill="none" stroke="var(--border-default)" strokeWidth="12" strokeLinecap="round" />
        {/* Fill */}
        <path
          d={fillPath}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          style={{
            filter: `drop-shadow(0 0 6px ${color})`,
            transition: 'all 1s ease',
          }}
        />
        {/* Center text */}
        <text x={CX} y={CY - 8} textAnchor="middle" fill="var(--text-primary)" fontSize="22" fontWeight="700" fontFamily="Outfit, sans-serif">
          {Math.round(pct * 100)}%
        </text>
        <text x={CX} y={CY + 12} textAnchor="middle" fill={color} fontSize="10" fontWeight="600">
          {label}
        </text>
      </svg>

      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-lg)',
            fontWeight: 700,
            marginBottom: '0.25rem',
          }}
        >
          {disease}
        </div>
        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
          Confidence:{' '}
          <span style={{ color, fontWeight: 600 }}>{confidence}%</span>
        </div>
      </div>
    </div>
  );
};

export default RiskGauge;
