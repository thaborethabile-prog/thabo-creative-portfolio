"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/approach", label: "Approach" },
  { href: "/capabilities", label: "Capabilities" },
];

export default function SiteHeader({ current, action }: { current?: string; action?: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <Link className="wordmark brand-logo" href="/" aria-label="Thabo Raliile home">
        <img src="/images/Designs-by-T-H-A-B-O-gif.gif" alt="Designs by T-H-A-B-O" />
      </Link>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((value) => !value)}>
        <span /><span />
      </button>
      <nav className={open ? "main-nav main-nav--open" : "main-nav"} aria-label="Main navigation" onClick={() => setOpen(false)}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} aria-current={current === link.href ? "page" : undefined}>{link.label}</Link>
        ))}
        {action ?? <Link className="nav-contact" href="/#contact">Get in touch <span>↗</span></Link>}
      </nav>
    </header>
  );
}
