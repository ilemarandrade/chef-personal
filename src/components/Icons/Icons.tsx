import type { ReactNode, SVGProps } from "react";

const Svg = ({
  children,
  ...props
}: SVGProps<SVGSVGElement> & { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    aria-hidden="true"
    className="size-5 flex-none"
    {...props}
  >
    {children}
  </svg>
);

export const MenuIcon = () => (
  <Svg strokeWidth={3}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </Svg>
);
export const CloseIcon = () => (
  <Svg strokeWidth={3}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Svg>
);
export const SunIcon = () => (
  <Svg>
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" />
  </Svg>
);
export const MoonIcon = () => (
  <Svg>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
  </Svg>
);
export const MonitorIcon = () => (
  <Svg>
    <rect x="2.5" y="4" width="19" height="13" />
    <path d="M8 21h8M12 17v4" />
  </Svg>
);
export const CameraIcon = () => (
  <Svg>
    <path d="M3 7h4l2-3h6l2 3h4v13H3z" />
    <circle cx="12" cy="13" r="3.5" />
  </Svg>
);
export const ImageIcon = () => (
  <Svg>
    <rect x="3" y="4" width="18" height="16" />
    <circle cx="9" cy="10" r="2" />
    <path d="M3 18l6-5 4 3 3-2 5 4" />
  </Svg>
);
