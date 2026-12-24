"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { links } from '@/lib/site';

export default function Navbar({ overlay = false }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className={`sticky top-0 z-40 border-b-2 border-gold text-white ${overlay ? "-mb-[4.625rem] bg-plum/90 backdrop-blur-md" : "bg-plum"}`}>
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6 py-2">
        <Link href="/" aria-label="Home" className="block shrink-0">
          <Image
            src="/assets/navlogo.png"
            alt="Upper Room Int'L Church"
            width={1980}
            height={514}
            priority
            className="h-14 w-auto"
          />
        </Link>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="primary-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
        <ul id="primary-navigation" className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 pt-4 md:flex md:w-auto md:flex-row md:gap-8 md:pt-0`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} aria-current={path === l.href ? "page" : undefined}
                className={path === l.href ? "border-b-2 border-gold text-halo" : "hover:text-halo"}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
