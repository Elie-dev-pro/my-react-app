import { FiArrowUpRight } from "react-icons/fi";

export default function Button() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-3 pt-7 text-center sm:pt-12">
      <h1 className="text-[40px] font-semibold leading-[1.08] tracking-tight text-stone-900 sm:text-7xl">
        Step into Style
        <br />
        &amp; Comfort
      </h1>
      <p className="mx-auto mt-1 max-w-md text-[17px] leading-[1.6] text-stone-400 sm:mt-2 sm:text-xs">
        Discover comfortable shoes designed to keep you moving through every moment of your day. designed to keep you moving through every moment of your day.
      </p>
      <div className="mt-3 flex justify-center gap-2 sm:mt-5">
        <a
          href="#products"
          className="inline-flex items-center gap-2 rounded bg-stone-900 px-3 py-1.5 text-[9px] font-medium text-white transition hover:bg-stone-700 sm:px-4 sm:py-2 sm:text-xs"
        >
          Shop now <FiArrowUpRight size={12} />
        </a>
        <a
          href="#categories"
          className="rounded border border-stone-300 px-3 py-1.5 text-[9px] font-medium text-stone-800 transition hover:border-stone-900 sm:px-4 sm:py-2 sm:text-xs"
        >
          Explore collection
        </a>
      </div>
      <a
        href="#benefits"
        className="relative mx-auto mt-3 flex h-[155px] max-w-3xl items-center justify-center sm:mt-5 sm:h-[280px]"
        aria-label="Scroll to shopping benefits"
      >
        <span className="hero-outline absolute select-none text-[60px] font-semibold tracking-widest sm:text-[170px] text-stone-400">
          SHOES
        </span>
        <img
          className="relative z-10 h-full max-h-[175px] w-auto object-contain grayscale drop-shadow-xl sm:max-h-[290px]"
          src="/images-removebg-preview.png"
          alt="Comfortable running shoes"
        />
      </a>
    </section>
  );
}
