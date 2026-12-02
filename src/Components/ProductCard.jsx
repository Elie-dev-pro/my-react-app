
import { useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiShoppingBag,
  FiStar,
  FiArrowUpRight,
} from "react-icons/fi";

const products = [
  {
    id: 1,
    name: "Classic Black Sneakers",
    price: "$84.00",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
    rating: 4.8,
  },
  {
    id: 2,
    name: "White Everyday Sneakers",
    price: "$95.00",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Blue Running Sneakers",
    price: "$79.00",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=500&q=80",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Sporty Blue Sneakers",
    price: "$89.00",
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=500&q=80",
    rating: 4.8,
  },
  {
    id: 5,
    name: "Black Street Sneakers",
    price: "$99.00",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80",
    rating: 4.9,
  },
  {
    id: 6,
    name: "Grey Casual Sneakers",
    price: "$74.00",
    image:
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=500&q=80",
    rating: 4.6,
  },
];

function ProductCard({ product }) {
  const [favorite, setFavorite] = useState(false);

  return (
    <div className="group min-w-0">
      {/* Product image */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Favorite button */}
        <button
          type="button"
          onClick={() => setFavorite(!favorite)}
          aria-label="Toggle favorite"
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-stone-800"
        >
          <FiHeart
            size={16}
            className={favorite ? "fill-red-500 text-red-500" : ""}
          />
        </button>

        {/* Shopping bag */}
        <button
          type="button"
          aria-label="Add to cart"
          className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-stone-900 shadow-sm transition hover:bg-stone-900 hover:text-white"
        >
          <FiShoppingBag size={15} />
        </button>
      </div>

      {/* Product information */}
      <div className="mt-3">
        <div className="flex items-center gap-1 text-xs text-amber-500">
          <FiStar size={12} fill="currentColor" />
          <span className="font-medium text-stone-700">
            {product.rating}
          </span>
        </div>

        <h3 className="mt-1 truncate text-xs font-semibold text-stone-900 sm:text-sm">
          {product.name}
        </h3>

        <p className="mt-1 text-xs font-bold text-stone-800 sm:text-sm">
          {product.price}
        </p>
      </div>
    </div>
  );
}

export default function CardComponent() {
  const [currentPage, setCurrentPage] = useState(0);

  const visibleProducts = products.slice(
    currentPage * 3,
    currentPage * 3 + 3
  );

  return (
    <section className="min-h-screen bg-stone-100 px-3 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl bg-white px-4 py-8 sm:px-8">

        {/* Featured Products Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-stone-900">
              Featured Products
            </h2>
            <p className="text-sm text-stone-500">
              Collection
            </p>
          </div>

          {/* Navigation arrows */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage(0)}
              disabled={currentPage === 0}
              aria-label="Previous products"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 text-stone-800 transition hover:bg-stone-900 hover:text-white disabled:opacity-30"
            >
              <FiChevronLeft size={16} />
            </button>

            <button
              type="button"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              aria-label="Next products"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-white transition hover:bg-stone-700 disabled:opacity-30"
            >
              <FiChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-6">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {/* Discount Banner */}
        <div className="mt-12 grid overflow-hidden rounded-2xl bg-stone-100 md:grid-cols-2">

          {/* Banner Image */}
          <div className="relative min-h-[220px]">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
              alt="Sneakers from our collection"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Banner Content */}
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10">
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-stone-500">
              Limited Time Offer
            </p>

            <h2 className="text-3xl font-bold leading-tight text-stone-900 sm:text-4xl">
              Saving 50%
              <br />
              All Online Store
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-stone-500">
              Discover your favorite sneakers and enjoy
              exclusive savings on our online collection.
            </p>

            <a
              href="#products"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
            >
              Shop Now
              <FiArrowUpRight size={16} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
