const BADGE_STYLES = {
  allowed: {
    bg: 'bg-green-100',
    border: 'border-green-500',
    text: 'text-green-800',
    icon: '✓',
    label: 'SAFE'
  },
  recommended: {
    bg: 'bg-green-100',
    border: 'border-green-500',
    text: 'text-green-800',
    icon: '★',
    label: 'RECOMMENDED'
  },
  allowed_limited: {
    bg: 'bg-yellow-100',
    border: 'border-yellow-500',
    text: 'text-yellow-800',
    icon: '⚡',
    label: 'LIMITED'
  },
  caution: {
    bg: 'bg-orange-100',
    border: 'border-orange-500',
    text: 'text-orange-800',
    icon: '⚠️',
    label: 'CAUTION'
  },
  avoid: {
    bg: 'bg-orange-100',
    border: 'border-orange-500',
    text: 'text-orange-800',
    icon: '⊘',
    label: 'AVOID'
  },
  prohibited: {
    bg: 'bg-red-100',
    border: 'border-red-500',
    text: 'text-red-800',
    icon: '✕',
    label: 'NOT SAFE'
  }
};

export default function RecommendationBadge({ recommendation, size = 'large' }) {
  const style = BADGE_STYLES[recommendation] || BADGE_STYLES.caution;

  if (size === 'small') {
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${style.bg} ${style.text}`}>
        <span>{style.icon}</span>
        <span>{style.label}</span>
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-2xl border-2 ${style.bg} ${style.border}`}>
      <span className="text-3xl">{style.icon}</span>
      <span className={`text-xl font-bold ${style.text}`}>{style.label}</span>
    </div>
  );
}

export function RecommendationIcon({ recommendation }) {
  const style = BADGE_STYLES[recommendation] || BADGE_STYLES.caution;
  return <span className="text-2xl">{style.icon}</span>;
}
