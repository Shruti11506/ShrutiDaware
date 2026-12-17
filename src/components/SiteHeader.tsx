"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { experience } from "@/content/experience";
import { filled } from "@/lib/todo";
import { visible } from "./Placeholder";
import { Icon } from "./Icon";
import { ScrollProgress } from "./motion/ScrollProgress";

const hasExperience = experience.some((entry) => visible(entry.title));

const nav = [
  { label: "SatQuery AI", href: "/#satquery" },
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  ...(hasExperience ? [{ label: "Experience", href: "/#experience" }] : []),
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const resume = filled(site.resumeUrl);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    const ids = ["intro", ...nav.map((item) => item.href.split("#")[1])];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (records) => {
        records.forEach((record) => {
          if (record.isIntersecting) setCurrent(record.target.id === "intro" ? null : record.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-rule bg-paper shadow-[0_1px_0_rgba(18,20,23,0.04)]"
          : "border-transparent bg-paper"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:bg-accent-soft focus:px-3 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-4 sm:px-8 lg:px-12">
        <Link
          href="/#intro"
          className="group flex items-center gap-3"
          aria-label={`${site.name}, home`}
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="wide grid size-9 place-items-center bg-ink text-[0.8rem] font-black tracking-tight text-accent-soft transition-transform duration-300 group-hover:-rotate-6"
          >
            {site.shortName}
          </span>
          <span className="hidden text-[0.95rem] font-semibold tracking-tight sm:inline">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current === item.href.split("#")[1] ? "location" : undefined}
                  className="relative px-3 py-2 text-sm font-medium text-graphite transition-colors hover:text-ink aria-[current]:text-ink after:absolute after:inset-x-3 after:bottom-1 after:h-[2px] after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:after:scale-x-100 aria-[current]:after:bg-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {resume && (
              <li className="ml-3">
                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-accent-soft hover:text-ink"
                >
                  Résumé
                  <span className="sr-only">(PDF, opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="on-ink fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-ink px-4 pt-6 pb-10 text-paper sm:px-8 md:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-ink-soft">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="semiwide flex items-center justify-between py-4 text-3xl font-bold tracking-tight hover:text-accent-soft"
                >
                  {item.label}
                  <Icon name="arrow-right" size={22} />
                </Link>
              </li>
            ))}
          </ul>
          {resume && (
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-accent-soft px-5 py-3 font-semibold text-ink"
            >
              <Icon name="file" size={18} />
              View résumé
            </a>
          )}
        </nav>
      </div>
      <ScrollProgress />
    </header>
  );
}
