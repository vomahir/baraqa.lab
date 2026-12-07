import Link from "next/link";

type Variant = "solid" | "outline" | "light";

const base =
  "hit [--hit-x:6px] [--hit-y:4px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-[opacity,background-color,color] duration-300 ease-out";

const variants: Record<Variant, string> = {
  solid: "bg-green text-cream hover:opacity-85",
  outline: "border border-green/30 text-green hover:bg-green hover:text-cream",
  light: "bg-cream text-green hover:opacity-90",
};

export function Button({
  href,
  variant = "solid",
  external,
  children,
  className = "",
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
