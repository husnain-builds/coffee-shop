"use client";

type HorizontalScrollRowProps = {
  children: React.ReactNode;
  className?: string;
};

export function HorizontalScrollRow({
  children,
  className = "",
}: HorizontalScrollRowProps) {
  return (
    <div
      className={`horizontal-scroll-row flex gap-5 overflow-x-auto pb-2 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
