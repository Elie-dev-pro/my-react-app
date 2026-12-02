const linkGroups = [
  {
    title: "Home",
    links: [{ label: "Welcome", href: "#home" }, { label: "About us", href: "#about" }],
  },
  {
    title: "About",
    links: [{ label: "Our story", href: "#about" }, { label: "Contact us", href: "#faq" }],
  },
  {
    title: "Help",
    links: [{ label: "FAQs", href: "#faq" }, { label: "Shipping", href: "#faq" }],
  },
  {
    title: "Shop by",
    links: [{ label: "All shoes", href: "#products" }, { label: "Categories", href: "#categories" }],
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-stone-950 px-5 py-6 text-white sm:py-9">
      <div className="grid w-full grid-cols-4 gap-3 sm:gap-8">
        {linkGroups.map((group) => (
          <div key={group.title}>
            <h2 className="mb-2 text-[9px] font-semibold sm:mb-3 sm:text-xs">{group.title}</h2>
            <nav aria-label={`${group.title} links`} className="flex flex-col gap-1.5 text-[7px] text-stone-400 sm:gap-2 sm:text-[10px]">
              {group.links.map((link) => (
                <a key={link.label} className="transition hover:text-white" href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        ))}
      </div>
      <p className="mt-5 w-full border-t border-white/15 pt-3 text-center text-[7px] text-stone-400 sm:mt-7 sm:pt-4 sm:text-[10px]">
        © Step into Style. Elie All rights reserved @ 2028.
      </p>
    </footer>
  );
}
