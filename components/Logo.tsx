export function LogoMark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 100"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      <path
        d="M14 20 V58 H106 V20"
        stroke="#1E3B32"
        strokeWidth={14}
        strokeLinecap="square"
        fill="none"
      />
      <circle cx={60} cy={86} r={9} fill="#D9822B" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`font-semibold tracking-tight ${className ?? ""}`}>
      baraqa<span className="text-orange">.</span>lab
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className="h-6 w-auto" />
      <Wordmark className="text-lg leading-none" />
    </span>
  );
}
