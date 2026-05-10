type Props = {
  label: string;
  value: string | number;
  hint: string;
  tone?: "default" | "warning";
};

export function MetricCard({ label, value, hint, tone = "default" }: Props) {
  return (
    <div className={`metric-card metric-card--${tone}`}>
      <span className="metric-card__label">{label}</span>
      <strong className="metric-card__value">{value}</strong>
      <small className="metric-card__hint">{hint}</small>
    </div>
  );
}
