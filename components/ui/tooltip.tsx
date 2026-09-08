"use client";

import { ReactNode, useState } from "react";

interface Props {
  label: string;
  children: ReactNode;
  side?: "top" | "bottom" | "left" | "right";
}
export function Tooltip({ label, children, side = "top" }: Props) {
  const [open, setOpen] = useState(false);
  const sideClasses =
    side === "top"
      ? "bottom-full left-1/2 -translate-x-1/2 mb-2"
      : side === "bottom"
        ? "top-full left-1/2 -translate-x-1/2 mt-2"
        : side === "left"
          ? "right-full top-1/2 -translate-y-1/2 mr-2"
          : "left-full top-1/2 -translate-y-1/2 ml-2";

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className={`bg-bg-elevated-highlight pointer-events-none absolute z-50 rounded-sm px-2 py-1 text-xs font-medium whitespace-nowrap text-white shadow-lg ${sideClasses}`}
        >
          {label}
        </span>
      )}
    </span>
  );
}
