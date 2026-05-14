import { SafeImage } from "./SafeImage";

/**
 * Full-bleed background with gradient overlays. Height comes from content + className padding.
 */
export function SectionBackdrop({
  src,
  fallbacks = [],
  alt,
  priority = false,
  sizes = "100vw",
  overlay = "from-navy/92 via-navy/82 to-slate-950/78",
  className = "",
  imageClassName = "object-cover",
  children,
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <SafeImage
        src={src}
        fallbacks={fallbacks}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`${imageClassName} z-0`}
      />
      <div
        className={`pointer-events-none absolute inset-0 z-[1] bg-gradient-to-br ${overlay}`}
      />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_top_right,rgba(125,211,252,0.1),transparent_55%)]" />
      <div className="relative z-[2]">{children}</div>
    </div>
  );
}
