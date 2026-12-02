import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { GiRunningShoe } from "react-icons/gi";
import { IoCartOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";

const links = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
];

export default function Navbar({ searchTerm, onSearchChange, cartCount, onCartClick }) {
  const [searchOpen, setSearchOpen] = useState(false);

  function updateSearch(value) {
    onSearchChange(value);
    if (value) {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-stone-100 bg-white/95 backdrop-blur">
      <div className="flex w-full flex-wrap items-center justify-between gap-x-3 px-5 py-2 sm:py-3">
        <a href="#home" className="flex shrink-0 items-center gap-2" aria-label="Brand Name home">
          <GiRunningShoe className="text-stone-950" size={30} />
          <span>
            <span className="block text-[10px] font-semibold leading-tight text-stone-900 sm:text-xs">
              Brand Name
            </span>
            <span className="block text-[8px] leading-tight tracking-wide text-stone-500 sm:text-[9px]">
              Tagline Here
            </span>
          </span>
        </a>

        <nav className="flex items-center gap-2 text-[9px] font-medium text-stone-600 sm:gap-6 sm:text-xs">
          {links.map((link) => (
            <a key={link.href} className="whitespace-nowrap transition hover:text-stone-950" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <label className="relative hidden lg:block">
            <CiSearch className="absolute left-2 top-1/2 -translate-y-1/2 text-stone-500" size={16} />
            <input
              className="w-32 rounded border border-stone-200 py-1 pl-7 pr-2 text-xs outline-none focus:border-stone-500"
              type="search"
              placeholder="Search"
              aria-label="Search products"
              value={searchTerm}
              onChange={(event) => updateSearch(event.target.value)}
            />
          </label>
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded border border-stone-200 text-stone-800 lg:hidden"
            onClick={() => setSearchOpen((open) => !open)}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
          >
            <CiSearch size={17} />
          </button>
          <button
            type="button"
            onClick={onCartClick}
            className="relative flex h-7 items-center gap-1 rounded bg-stone-900 px-1.5 text-white transition hover:bg-stone-700"
            aria-label={`Open shopping cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          >
            <IoCartOutline size={16} />
            <span className="text-[9px] font-medium">{cartCount}</span>
          </button>
          <a
            href="#footer"
            className="flex h-7 w-7 items-center justify-center rounded bg-stone-900 text-white"
            aria-label="Contact us"
          >
            <FiUser size={14} />
          </a>
        </div>

        {searchOpen && (
          <label className="relative order-4 mt-2 block w-full lg:hidden">
            <CiSearch className="absolute left-2 top-1/2 -translate-y-1/2 text-stone-500" size={16} />
            <input
              autoFocus
              className="w-full rounded border border-stone-200 py-2 pl-8 pr-2 text-xs outline-none focus:border-stone-500"
              type="search"
              placeholder="Search shoes"
              aria-label="Search products"
              value={searchTerm}
              onChange={(event) => updateSearch(event.target.value)}
            />
          </label>
        )}
      </div>
    </header>
  );
}
