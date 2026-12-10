export function Stars({ value, max = 3 }: { value: number; max?: number }) {
  return (
    <span className="stars" aria-label={`${value} από ${max}`}>
      {Array.from({ length: max }, (_, index) => (
        <span key={index} className={index < value ? "star on" : "star"} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}
