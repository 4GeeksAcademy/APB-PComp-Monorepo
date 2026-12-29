import Link from "next/link";
import type { ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
  onNavigate?: (href: string) => void;
};

export default function AppShell({ children, onNavigate }: AppShellProps) {
  return (
    <div className="app-frame">
      <header className="topbar">
        <Link
          className="brand"
          href="/"
          aria-label="TrackFlow, candidaturas"
          onClick={onNavigate ? (event) => {
            event.preventDefault();
            onNavigate("/");
          } : undefined}
        >
          <span className="brand-mark" aria-hidden="true">T</span>
          <span className="brand-name">TrackFlow</span>
        </Link>
        <div className="workspace-label">
          <span>People &amp; Talent</span>
          <span className="workspace-location">Zaragoza</span>
        </div>
      </header>
      {children}
    </div>
  );
}
