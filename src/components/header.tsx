"use client";

import { useState } from "react";
import Link from "next/link";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Watches");

  const menuItems = [
    { label: "Watches", href: "/watches", icon: "watch" },
    { label: "Certified Pre-Owned", href: "/certified-pre-owned", icon: "certified" },
    { label: "Jewellery", href: "/jewellery", icon: "jewellery" },
    { label: "RODEX World", href: "/world" },
    { label: "Gifts", href: "/gifts" },
    { label: "Service", href: "/service" },
    { label: "Boutique Finder", href: "/boutiques" },
    { label: "Book an Appointment", href: "/appointments" },
    { label: "Contact", href: "/contact" },
  ];

  const subMenus: Record<
    string,
    { label: string; href: string; featured?: boolean }[]
  > = {
    Watches: [
      { label: "Shop All", href: "/watches" },
      { label: "Brands", href: "/watches/brands", featured: true },
      { label: "New Arrivals", href: "/watches/new-arrivals" },
      { label: "Men's Watches", href: "/watches/mens" },
      { label: "Women's Watches", href: "/watches/womens" },
    ],
    "Certified Pre-Owned": [
      { label: "Shop All", href: "/certified-pre-owned" },
      { label: "Brands", href: "/certified-pre-owned/brands", featured: true },
      { label: "New Arrivals", href: "/certified-pre-owned/new-arrivals" },
      { label: "World of Certified Pre-Owned", href: "/certified-pre-owned/world" },
      { label: "Sell or Trade Your Watch", href: "/certified-pre-owned/trade" },
    ],
    Jewellery: [
      { label: "Shop All", href: "/jewellery" },
      { label: "Rings", href: "/jewellery/rings" },
      { label: "Necklaces", href: "/jewellery/necklaces" },
      { label: "Earrings", href: "/jewellery/earrings" },
      { label: "Bracelets", href: "/jewellery/bracelets" },
    ],
  };

  return (
    <>
    <header className="relative z-40 h-[112px] border-b border-black/10 bg-white">
      <div className="mx-auto flex h-full items-center px-5 sm:px-10 lg:px-20">
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="mr-7 flex h-10 w-10 items-center justify-center sm:mr-10"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-6 w-6"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <Link
          href="/"
          aria-label="Rodex home"
          className="flex shrink-0 items-baseline text-black"
        >
          <span
            className="text-[42px] font-bold leading-none tracking-[0.08em] sm:text-[46px]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            RODEX
          </span>
          <span className="ml-3 text-[21px] font-medium tracking-[0.08em] sm:text-[23px]">
            1888
          </span>
        </Link>

        <form
          role="search"
          className="mx-auto hidden w-full max-w-[600px] px-8 lg:block"
        >
          <label className="relative block">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5d70a1"
              strokeWidth="1.5"
              className="absolute left-1 top-1/2 h-7 w-7 -translate-y-1/2"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5" />
            </svg>
            <input
              type="search"
              aria-label="Search products"
              placeholder="Watches, Jewellery, Rolex, ..."
              className="h-12 w-full border-b border-black/20 bg-transparent pl-10 pr-4 text-xl text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-700"
            />
          </label>
        </form>

        <nav aria-label="Utility navigation" className="ml-auto flex items-center gap-5 sm:gap-7">
          <Link
            href="/account"
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center text-slate-700 sm:flex"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-7 w-7"
            >
              <circle cx="12" cy="7.5" r="3.5" />
              <path d="M4.5 20c.5-4.2 3-6.5 7.5-6.5s7 2.3 7.5 6.5" />
            </svg>
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="hidden h-10 w-10 items-center justify-center text-slate-700 sm:flex"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-7 w-7"
            >
              <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.8l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.4 1-1a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping bag"
            className="flex h-10 w-10 items-center justify-center text-slate-700"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-7 w-7"
            >
              <path d="M5 8.5h14l-1 11H6l-1-11Z" />
              <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
            </svg>
          </Link>
        </nav>
      </div>
    </header>

    {menuOpen && (
      <div className="fixed inset-0 z-50">
        <button
          type="button"
          aria-label="Close menu"
          className="absolute inset-0 bg-black/25"
          onClick={() => setMenuOpen(false)}
        />

        <aside className="absolute left-0 top-0 h-full w-[390px] max-w-[92vw] overflow-y-auto bg-white shadow-2xl lg:hidden">
          <div className="flex h-[112px] items-center justify-between border-b border-black/10 px-6">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="text-3xl font-bold tracking-[0.08em]"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              RODEX
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center text-3xl"
            >
              ×
            </button>
          </div>

          <nav aria-label="Mobile menu" className="px-6">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex h-16 items-center border-b border-black/15 text-xl"
            >
              Home
            </Link>
            {menuItems.map((item) => (
              <div key={item.label}>
                <div
                  className={`flex h-16 items-center justify-between border-b border-black/15 text-xl ${
                    item.icon === "certified" ? "text-[#111827]" : ""
                  } ${item.icon === "jewellery" ? "text-[#657da7]" : ""}`}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex h-full flex-1 items-center"
                  >
                    {item.label}
                  </Link>
                  {subMenus[item.label] ? (
                    <button
                      type="button"
                      aria-label={`View ${item.label} links`}
                      onClick={() =>
                        setActiveMenu(activeMenu === item.label ? "" : item.label)
                      }
                      className="flex h-full w-12 items-center justify-end text-2xl"
                    >
                      ›
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex h-full w-12 items-center justify-end text-2xl"
                      aria-label={`Open ${item.label}`}
                    >
                      ›
                    </Link>
                  )}
                </div>
                {activeMenu === item.label && subMenus[item.label] && (
                  <div className="border-b border-black/15 bg-[#f7f7f5] px-4 py-3">
                    {subMenus[item.label].map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-11 items-center text-sm"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </aside>

        <div className="absolute left-0 top-[112px] hidden h-[calc(100%-112px)] w-full overflow-hidden bg-white lg:flex">
          <nav
            aria-label="Primary menu"
            className="w-[390px] shrink-0 border-r border-black/10 px-12 py-10"
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="mb-4 flex h-12 items-center border-b border-black/10 text-lg"
            >
              Home
            </Link>
            {menuItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onMouseEnter={() => setActiveMenu(item.label)}
                onClick={() => setActiveMenu(item.label)}
                className={`flex h-12 w-full items-center justify-between border-b border-black/10 text-left text-lg ${
                  activeMenu === item.label ? "text-[#111827]" : "text-[#60739b]"
                }`}
              >
                <span>{item.label}</span>
                <span>›</span>
              </button>
            ))}
          </nav>

          <div className="flex-1 overflow-y-auto px-12 py-10">
            {subMenus[activeMenu] ? (
              <div>
                <p className="mb-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#60739b]">
                  {activeMenu}
                </p>
                <div className="mb-10 flex flex-col">
                  {subMenus[activeMenu].map((subItem) => (
                    <Link
                      key={subItem.label}
                      href={subItem.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex h-12 items-center justify-between border-b border-transparent text-xl"
                    >
                      <span>{subItem.label}</span>
                      {subItem.featured && <span>›</span>}
                    </Link>
                  ))}
                </div>

                <div className="grid max-w-[760px] grid-cols-2 gap-5">
                  <Link
                    href={
                      activeMenu === "Certified Pre-Owned"
                        ? "/certified-pre-owned"
                        : activeMenu === "Jewellery"
                          ? "/jewellery"
                          : "/watches"
                    }
                    onClick={() => setMenuOpen(false)}
                    className="group"
                  >
                    <div className="h-[280px] bg-[linear-gradient(135deg,#e9ecef,#cfd5dc)] transition-transform duration-500 group-hover:scale-[1.02]" />
                    <p className="mt-5 text-2xl font-semibold">
                      {activeMenu === "Certified Pre-Owned"
                        ? "Omega Certified Pre-Owned"
                        : activeMenu === "Jewellery"
                          ? "Signature Jewellery"
                          : "RODEX Selected Watches"}
                    </p>
                    <p className="mt-3 border-b border-transparent text-base group-hover:border-black">
                      Shop now →
                    </p>
                  </Link>

                  <Link
                    href="/world"
                    onClick={() => setMenuOpen(false)}
                    className="group"
                  >
                    <div className="h-[280px] bg-[linear-gradient(135deg,#b4bbc4,#4d5968)] transition-transform duration-500 group-hover:scale-[1.02]" />
                    <p className="mt-5 text-2xl font-semibold">
                      {activeMenu === "Certified Pre-Owned"
                        ? "Certified by RODEX"
                        : "Explore RODEX"}
                    </p>
                    <p className="mt-3 border-b border-transparent text-base group-hover:border-black">
                      Learn more →
                    </p>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center">
                <Link
                  href={menuItems.find((item) => item.label === activeMenu)?.href || "/"}
                  onClick={() => setMenuOpen(false)}
                  className="text-4xl font-semibold"
                >
                  Explore {activeMenu} →
                </Link>
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute right-8 top-[-76px] z-10 flex h-12 w-12 items-center justify-center text-3xl"
          >
            ×
          </button>
        </div>
      </div>
    )}
    </>
  );
}
