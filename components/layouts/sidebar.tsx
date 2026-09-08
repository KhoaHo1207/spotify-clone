"use client";

import { cn } from "@/lib/utils";
import { Home, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/router";
import { useTransition } from "react";

interface Props {
  forceCollapseOn?: "md";
  alwaysExpanded?: boolean;
  onNavigate?: () => void;
}

export default function Sidebar({
  forceCollapseOn,
  alwaysExpanded,
  onNavigate,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <aside
      className={cn(
        "flex h-full min-h-0 flex-col gap-2 transition-[width] duration-300",
      )}
    >
      <nav className="bg-bg-elevated-base rounded-lg p-2">
        <ul className="flex flex-col gap-1">
          <li>
            <Link
              href={"/"}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-4 rounded-md px-3 py-2 text-sm font-bold transition",
                isActive("/")
                  ? "text-text-base"
                  : "text-text-subdued hover:text-text-base",
              )}
            >
              <Home size={24} className={isActive("/") ? "fill-current" : ""} />
            </Link>
          </li>
          <li>
            <Link
              href={"/"}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-4 rounded-md px-3 py-2 text-sm font-bold transition",
                isActive("/search")
                  ? "text-text-base"
                  : "text-text-subdued hover:text-text-base",
              )}
            >
              <Search size={24} strokeWidth={isActive("/search") ? 3 : 2.4} />
            </Link>
          </li>
        </ul>
      </nav>

      {/* Next Code Goes Here */}
    </aside>
  );
}
