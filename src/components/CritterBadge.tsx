interface CritterBadgeProps {
  emoji: string;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  onClick?: () => void;
  title?: string;
}

const SIZES = {
  sm: { box: 34, font: 18 },
  md: { box: 42, font: 22 },
  lg: { box: 78, font: 42 }
};

export function CritterBadge({
  emoji,
  size = 'md',
  active = false,
  onClick,
  title
}: CritterBadgeProps) {
  const { box, font } = SIZES[size];
  const style = {
    width: box,
    height: box,
    fontSize: font
  };

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        title={title}
        aria-label={title}
        className={`critter-badge is-clickable ${active ? 'is-active' : ''}`}
        style={style}
      >
        <span>{emoji}</span>
      </button>
    );
  }

  return (
    <span className={`critter-badge ${active ? 'is-active' : ''}`} style={style}>
      <span>{emoji}</span>
    </span>
  );
}
