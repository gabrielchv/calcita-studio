export function Marquee({
  items,
  duration = 42,
  className = "",
}: {
  items: readonly string[];
  duration?: number;
  className?: string;
}) {
  const track = (
    <div className="marquee__track">
      {items.map((item) => (
        <span className="marquee__item" key={item}>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee ${className}`}
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      aria-hidden="true"
    >
      {track}
      {track}
    </div>
  );
}
