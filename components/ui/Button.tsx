import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  download?: boolean;
  className?: string;
  disabled?: boolean;
};

export function Button({ href, children, variant = "primary", external, download, className = "", disabled }: Props) {
  const styles =
    variant === "primary"
      ? "bg-amber text-asphalt hover:bg-paper"
      : "border border-fog/40 text-paper hover:border-amber hover:text-amber";
  return (
    <a
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      download={download || undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex min-h-12 items-center gap-3 px-6 font-mono text-[0.75rem] uppercase tracking-[0.16em] transition-colors duration-300 ${styles} ${
        disabled ? "pointer-events-none opacity-45" : ""
      } ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
