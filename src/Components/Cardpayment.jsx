
import { useState } from "react";

import {
  FaWallet,
  FaArrowsAltV,
  FaHeadset,
  FaTruck,
} from "react-icons/fa";

const benefits = [
  {
    icon: FaWallet,
    title: "All Payment Method",
    description: "Lorem ipsum dolor sit amet, consectetur elit.",
  },
  {
    icon: FaArrowsAltV,
    title: "Great Value",
    description: "Lorem ipsum dolor sit amet, consectetur elit.",
  },
  {
    icon: FaHeadset,
    title: "Customers Service",
    description: "Lorem ipsum dolor sit amet, consectetur elit.",
  },
  {
    icon: FaTruck,
    title: "Completely Free Shipping",
    description: "Lorem ipsum dolor sit amet, consectetur elit.",
  },
];

const categories = [
  {
    name: "For men",
    images: [
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=600&q=80",
    ],
    links: [
      "/men/shoes",
      "/men/clothing",
      "/men/accessories",
    ],
  },
  {
    name: "For Women",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80",
    ],
    links: [
      "/women/shoes",
      "/women/clothing",
      "/women/accessories",
    ],
  },
  {
    name: "For Kids",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
    ],
    links: [
      "/kids/shoes",
      "/kids/clothing",
      "/kids/accessories",
    ],
  },
];

export default function Cardpayment() {
  const [activeCategory, setActiveCategory] = useState(0);

  const selectedCategory = categories[activeCategory];

  return (
    <section className="w-full bg-white px-4 py-8 sm:px-6 lg:px-10">

      {/* Benefits Cards */}
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4 h-40">

        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="flex min-h-[145px] flex-col items-center justify-center rounded-2xl bg-[#f5f5f5] px-4 py-5 text-center transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Icon */}
              <div className="mb-3 flex h-20 w-12 items-center justify-center rounded-full bg-[#222222] text-white">
                <Icon size={22} />
              </div>

              {/* Title */}
              <h3 className="mb-2 text-xs font-semibold text-[#222222] sm:text-sm">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="max-w-[180px] text-[10px] leading-4 text-gray-400 sm:text-xs">
                {benefit.description}
              </p>
            </div>
          );
        })}

      </div>

      {/* Categories Section */}
      <div className="mx-auto mt-20 grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-[230px_1fr] lg:items-center lg:gap-10">

        {/* Left Side: Category Menu */}
        <div>
          <h2 className="mb-5 max-w-[250px] text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">
            Best in the categories
          </h2>

          <div className="flex flex-col gap-1">

            {categories.map((category, index) => (
              <button
                key={category.name}
                type="button"
                onClick={() => setActiveCategory(index)}
                className={`w-full rounded-md px-3 py-3 text-left text-sm transition duration-200 ${
                  activeCategory === index
                    ? "bg-[#242121] text-white shadow-md"
                    : "border-b border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category.name}
              </button>
            ))}

          </div>
        </div>

        {/* Right Side: Product Images */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

          {selectedCategory.images.map((image, index) => (
            <a
              key={`${activeCategory}-${index}`}
              href={selectedCategory.links[index]}
              className="group relative block overflow-hidden rounded-2xl bg-gray-100"
            >
              <img
                src={image}
                alt={`${selectedCategory.name} product ${index + 1}`}
                className="h-[300px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[220px] lg:h-[280px]"
              />

              <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />
            </a>
          ))}

        </div>

      </div>
    </section>
  );
}
