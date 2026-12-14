import { useState } from "react";
import Icon from "./Icon";
import { categoryTheme } from "../data/courses";

// Course image, or, when a course has no image or it fails to load, a branded visual
// placeholder built from the course category's gradient and icon.
function CourseCover({ course, className = "", imgClassName = "", eager = false, iconSize = "md" }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const theme = categoryTheme(course.category);
  const showImage = Boolean(course.image) && failedSrc !== course.image;

  const sizes = {
    sm: ["h-6 w-6 rounded-md", "h-4 w-4"],
    md: ["h-14 w-14 rounded-2xl", "h-7 w-7"],
    lg: ["h-20 w-20 rounded-3xl sm:h-24 sm:w-24", "h-10 w-10 sm:h-12 sm:w-12"],
  };
  const [iconBox, iconClass] = sizes[iconSize] ?? sizes.md;

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${theme.gradient} ${className}`}>
      {showImage ? (
        <>
          <img
            src={course.image}
            alt={`${course.title} course cover`}
            loading={eager ? "eager" : "lazy"}
            onError={() => setFailedSrc(course.image)}
            className={`h-full w-full object-cover ${imgClassName}`}
          />
          {/* Soft gradient keeps overlaid badges readable on bright photos. */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/30"
            aria-hidden="true"
          />
        </>
      ) : (
        <div
          role="img"
          aria-label={`${course.title} cover illustration`}
          className={`relative flex h-full w-full items-center justify-center ${imgClassName}`}
        >
          {/* Dot grid + glow shapes */}
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.22)_1px,transparent_0)] bg-[size:18px_18px]"
            aria-hidden="true"
          />
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" aria-hidden="true" />
          <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-black/15 blur-2xl" aria-hidden="true" />
          <div
            className="absolute right-6 bottom-6 h-16 w-16 rotate-12 rounded-2xl border-2 border-white/20"
            aria-hidden="true"
          />
          <div className="absolute left-8 top-10 h-6 w-6 rounded-full border-2 border-white/25" aria-hidden="true" />

          <span
            className={`relative flex items-center justify-center border border-white/30 bg-white/15 text-white shadow-lg backdrop-blur-sm ${iconBox}`}
            aria-hidden="true"
          >
            <Icon name={theme.icon} className={iconClass} strokeWidth={1.75} />
          </span>
        </div>
      )}
    </div>
  );
}

export default CourseCover;
