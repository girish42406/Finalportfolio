type PlaceholderProps = {
  label: string;
  className?: string;
};

export function Placeholder({ label, className = "" }: PlaceholderProps) {
  return (
    <div className={`placeholder ${className}`} aria-label={label}>
      <span>{label}</span>
    </div>
  );
}
