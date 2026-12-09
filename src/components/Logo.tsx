import Image from "next/image";

const RATIO = 1564 / 368;

/** The official Solomon Capital wordmark (raster, from the supplied logo file). */
export function Logo({
  variant = "color",
  height = 34,
  className = "",
  preload = false,
}: {
  variant?: "color" | "reverse";
  height?: number;
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={variant === "color" ? "/brand/solomon-capital-logo.png" : "/brand/solomon-capital-logo-reverse.png"}
      alt="Solomon Capital"
      width={Math.round(height * RATIO)}
      height={height}
      preload={preload}
      className={`h-auto select-none ${className}`}
      style={{ width: Math.round(height * RATIO) }}
    />
  );
}
