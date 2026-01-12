import React from "react";

type IconName =
  | "clock"
  | "snow"
  | "shield"
  | "target"
  | "bell"
  | "apps"
  | "device"
  | "zap"
  | "lock";

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const props = {
    className,
    stroke: "currentColor",
    strokeWidth: 1.7,
    fill: "none",
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  } as const;

  switch (name) {
    case "clock":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7v5l3 2" strokeLinecap="round" />
        </svg>
      );
    case "snow":
      return (
        <svg {...props}>
          <path d="M12 3v18M4.5 7l15 10M4.5 17L19.5 7" strokeLinecap="round" />
        </svg>
      );
    case "shield":
      return (
        <svg {...props}>
          <path d="M12 3l7 3v5c0 5-3.5 7.5-7 10-3.5-2.5-7-5-7-10V6l7-3Z" />
        </svg>
      );
    case "target":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="7" />
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 5v2M12 17v2M5 12h2M17 12h2" strokeLinecap="round" />
        </svg>
      );
    case "bell":
      return (
        <svg {...props}>
          <path
            d="M12 3a6 6 0 0 0-6 6c0 3.5-1.5 5.5-2.5 7a1 1 0 0 0 .8 1.5h15.4a1 1 0 0 0 .8-1.5c-1-1.5-2.5-3.5-2.5-7a6 6 0 0 0-6-6Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9.5 17.5a2.5 2.5 0 0 0 5 0" strokeLinecap="round" />
        </svg>
      );
    case "apps":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="2" />
          <rect x="14" y="3" width="7" height="7" rx="2" />
          <rect x="3" y="14" width="7" height="7" rx="2" />
          <rect x="14" y="14" width="7" height="7" rx="2" />
        </svg>
      );
    case "device":
      return (
        <svg {...props}>
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <circle cx="12" cy="18" r="1" />
        </svg>
      );
    case "zap":
      return (
        <svg {...props}>
          <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8Z" />
        </svg>
      );
    case "lock":
      return (
        <svg {...props}>
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );
    default:
      return null;
  }
}
