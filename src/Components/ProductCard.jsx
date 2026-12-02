import { useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiShoppingBag,
  FiStar,
} from "react-icons/fi";

const products = [
  {
    id: 1,
    name: "Classic Black Sneakers",
    price: 84,
    category: "men",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
  },
  {
    id: 2,
    name: "White Everyday Sneakers",
    price: 95,
    category: "women",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Blue Running Sneakers",
    price: 79,
    category: "men",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Sporty Blue Sneakers",
    price: 89,
    category: "women",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
  },
  {
    id: 5,
    name: "Black Street Sneakers",
    price: 99,
    category: "kids",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
  },
  {
    id: 6,
    name: "Grey Casual Sneakers",
    price: 74,
    category: "kids",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=600&q=80",
    rating: 4.6,
  },
];

function ProductTile({ product, onAddToCart }) {
  const [favorite, setFavorite] = useState(false);

  return (
    <article className="group min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-stone-100 sm:rounded-xl">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <button
          type="button"
          onClick={() => setFavorite((isFavorite) => !isFavorite)}
          aria-label={favorite ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-stone-800 sm:right-2 sm:top-2 sm:h-8 sm:w-8"
        >
          <FiHeart size={17} className={favorite ? "fill-red-500 text-red-500" : ""} />
        </button>
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-stone-900 shadow-sm transition hover:bg-stone-900 hover:text-white sm:bottom-2 sm:right-2 sm:h-8 sm:w-8"
        >
          <FiShoppingBag size={16} />
        </button>
      </div>
      <div className="mt-1.5 sm:mt-2">
        <div className="flex items-center gap-0.5 text-[8px] text-stone-500 sm:text-xs">
          <FiStar size={10} fill="currentColor" />
          <span className="font-medium">{product.rating}</span>
        </div>
        <h3 className="mt-0.5 truncate text-[9px] font-medium text-stone-900 sm:mt-1 sm:text-sm">{product.name}</h3>
        <p className="mt-0.5 text-[9px] font-semibold text-stone-800 sm:mt-1 sm:text-sm">${product.price.toFixed(2)}</p>
      </div>
    </article>
  );
}

export default function ProductCard({ searchTerm, category, currentPage, onPageChange, onAddToCart }) {
  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });
  const visibleProducts = filteredProducts.length
    ? [
        ...filteredProducts.slice(currentPage % filteredProducts.length),
        ...filteredProducts.slice(0, currentPage % filteredProducts.length),
      ]
    : [];
  const canBrowseProducts = filteredProducts.length > 1;

  return (
    <section id="products" className="scroll-mt-20 bg-white px-5 py-7 sm:py-12">
      <div className="w-full">
        <div className="mb-4 flex items-end justify-between gap-4 sm:mb-6">
          <div>
            <h2 className="text-[15px] font-semibold leading-tight tracking-tight text-stone-900 sm:text-2xl">
              Featured Products
            </h2>
            <p className="text-[11px] leading-tight text-stone-600 sm:text-sm">Collection</p>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() =>
                onPageChange((currentPage - 1 + filteredProducts.length) % filteredProducts.length)
              }
              disabled={!canBrowseProducts}
              aria-label="Previous products"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-stone-800 transition hover:bg-stone-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
            >
              <FiChevronLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => onPageChange((currentPage + 1) % filteredProducts.length)}
              disabled={!canBrowseProducts}
              aria-label="Next products"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-stone-900 text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
            >
              <FiChevronRight size={17} />
            </button>
          </div>
        </div>

        {visibleProducts.length ? (
          <div className="grid grid-cols-3 gap-x-2 gap-y-4 sm:gap-x-5 sm:gap-y-6">
            {visibleProducts.map((product) => (
              <ProductTile key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-stone-50 px-5 py-8 text-center text-xs text-stone-500 sm:text-sm">
            No shoes match your search. Try another name or category.
          </p>
        )}

        <div id="about" className="mt-8 grid grid-cols-[0.9fr_1.1fr] overflow-hidden rounded-xl bg-stone-50 sm:mt-12 sm:rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80"
            alt="A pair of colorful sneakers"
            className="h-full min-h-[145px] w-full object-cover sm:min-h-[260px]"
            loading="lazy"
          />
          <div className="flex flex-col items-start justify-center px-2.5 py-3 sm:px-8 sm:py-10">
            <h2 className="text-[16px] font-semibold leading-tight text-stone-900 sm:text-3xl">
              Saving 50%
              <br />
              All Online Store
            </h2>
            <p className="mt-1.5 text-[8px] leading-relaxed text-stone-500 sm:mt-3 sm:text-sm sm:leading-6">
              Find a pair you love and enjoy special savings on our collection.
            </p>
            <a
              href="#products"
              className="mt-2 rounded bg-stone-900 px-2.5 py-1 text-[8px] font-medium text-white transition hover:bg-stone-700 sm:mt-5 sm:rounded-md sm:px-4 sm:py-2 sm:text-xs"
            >
              Shop Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
