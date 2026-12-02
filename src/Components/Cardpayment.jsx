import {
  FaArrowsAltV,
  FaHeadset,
  FaTruck,
  FaWallet,
} from "react-icons/fa";

const benefits = [
  { icon: FaWallet, title: "All payment methods", description: "Safe and secure" },
  { icon: FaArrowsAltV, title: "Great value", description: "Quality for less" },
  { icon: FaHeadset, title: "Customer service", description: "We're here to help" },
  { icon: FaTruck, title: "Free shipping", description: "On every order" },
];

const categories = [
  {
    id: "men",
    name: "For men",
    images: [
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    id: "women",
    name: "For women",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    id: "kids",
    name: "For kids",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=600&q=80",
    ],
  },
];

export default function Cardpayment({ selectedCategory, onCategorySelect }) {
  const selected = categories.find((category) => category.id === selectedCategory);
  const images = selected?.images ?? categories[0].images;

  return (
    <section className="px-15 py-6 sm:py-10" aria-label="Shopping benefits and categories">
      <div id="benefits" className="grid w-full grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
        {benefits.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex min-h-[68px] flex-col items-center justify-center rounded-lg bg-stone-100 px-1 py-2 text-center sm:min-h-28 sm:rounded-xl sm:px-3 sm:py-4"
          >
            <span className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-stone-900 text-white sm:mb-2.5 sm:h-9 sm:w-9">
              <Icon size={15} />
            </span>
            <h2 className="text-[7px] font-semibold leading-tight text-stone-900 sm:text-xs">{title}</h2>
            <p className="mt-0.5 hidden text-[9px] text-stone-500 sm:block">{description}</p>
          </div>
        ))}
      </div>

      <div id="categories" className="mt-8 grid w-full grid-cols-[84px_1fr] items-center gap-2 sm:mt-12 sm:grid-cols-[180px_1fr] sm:gap-6 lg:grid-cols-[210px_1fr]">
        <div>
          <h2 className="text-[15px] font-semibold leading-tight text-stone-900 sm:text-2xl">
            Best in the categories
          </h2>
          <div className="mt-2 flex flex-col items-start gap-1 sm:mt-4 sm:gap-1.5">
            <button
              type="button"
              onClick={() => onCategorySelect("all")}
              className={`rounded px-2 py-1 text-[7px] transition sm:px-3 sm:py-1.5 sm:text-xs ${
                selectedCategory === "all"
                  ? "bg-stone-900 text-white"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              All shoes
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategorySelect(category.id)}
                className={`rounded px-2 py-1 text-[7px] transition sm:px-3 sm:py-1.5 sm:text-xs ${
                  selectedCategory === category.id
                    ? "bg-stone-900 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
          {images.map((image, index) => (
            <a
              key={`${selectedCategory}-${image}`}
              href="#products"
              onClick={() => onCategorySelect(selectedCategory === "all" ? "men" : selectedCategory)}
              className="group overflow-hidden rounded-md bg-stone-100 sm:rounded-xl"
              aria-label={`Shop ${selected?.name ?? "shoes"}`}
            >
              <img
                src={image}
                alt={`${selected?.name ?? "Featured"} shoes ${index + 1}`}
                className="h-[88px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-44 lg:h-56"
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
