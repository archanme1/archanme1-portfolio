export function TechnicalLabel({
  children,
  className = "",
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "p" | "div";
}) {
  return <Tag className={`mono-label ${className}`}>{children}</Tag>;
}
