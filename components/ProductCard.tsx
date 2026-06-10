import EmailForm from "./EmailForm";

interface ProductCardProps {
  variant: "primary" | "secondary";
  badge: string;
  title: string;
  description: string;
  price?: string;
  type: "prompt" | "custom";
  ctaLabel: string;
}

export default function ProductCard({
  variant,
  badge,
  title,
  description,
  price,
  type,
  ctaLabel,
}: ProductCardProps) {
  const cardClass =
    variant === "primary" ? "glass-card p-5" : "glass-card-dim p-4";

  return (
    <div className={cardClass}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <span
            className="inline-block rounded px-1.5 py-0.5 mb-2
            text-[10px] tracking-widest uppercase
            bg-white/[0.07] text-white/50"
          >
            {badge}
          </span>
          <h2
            className={`font-bold text-white leading-snug ${
              variant === "primary" ? "text-[15px]" : "text-[13px]"
            }`}
          >
            {title}
          </h2>
          <p className="mt-1 text-[11px] text-white/35">{description}</p>
        </div>
        {price && (
          <div
            className={`shrink-0 font-black text-white tabular-nums ${
              variant === "primary" ? "text-[28px]" : "text-[20px]"
            }`}
          >
            {price}
          </div>
        )}
      </div>
      <EmailForm type={type} ctaLabel={ctaLabel} />
    </div>
  );
}
