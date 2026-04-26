"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../Logo/Logo";
import BtnSingUp from "../Button/BtnSingUp";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function NavLinks({ onClick }: { onClick?: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {links.map((l) => {
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            onClick={onClick}
            className={[
              "px-3 py-2 text-sm transition-colors",
              active ? "text-white" : "text-white/80 hover:text-white",
            ].join(" ")}
          >
            {l.label}
          </Link>
        );
      })}
    </>
  );
}

export default function MainNav() {
  const [open, setOpen] = useState(false);

  const handleToggle = () => setOpen((prev) => !prev);
  const handleClose = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#002F49] text-white">
      <div className="mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden md:block">
          <div className="flex items-center gap-6">
            <NavLinks />
          </div>
        </nav>

        {/* Desktop button */}
        <div className="hidden md:block">
          <BtnSingUp />
        </div>

        {/* Mobile: botón menú */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 focus:outline-none"
          onClick={handleToggle}
          aria-label="Toggle menu"
        >
          {open ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#002F49]">
          <nav className="flex flex-col px-4 pt-2 pb-3 space-y-1">
            <NavLinks onClick={handleClose} />
            <div className="pt-2">
              <BtnSingUp />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
