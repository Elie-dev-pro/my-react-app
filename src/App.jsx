import { useState } from "react";
import Button from "./Components/Button";
import Cardpayment from "./Components/Cardpayment";
import CartDrawer from "./Components/CartDrawer";
import Faq from "./Components/Faq";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import ProductCard from "./Components/ProductCard";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  function addToCart(product) {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);
      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  function changeQuantity(productId, quantity) {
    setCartItems((items) =>
      quantity < 1
        ? items.filter((item) => item.product.id !== productId)
        : items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item,
          ),
    );
  }

  function removeFromCart(productId) {
    setCartItems((items) => items.filter((item) => item.product.id !== productId));
  }

  function updateSearchTerm(value) {
    setSearchTerm(value);
    setCurrentPage(0);
  }

  function selectCategory(value) {
    setCategory(value);
    setCurrentPage(0);
  }

  return (
    <div className="min-h-screen bg-white text-stone-900">
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={updateSearchTerm}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />
      <main>
        <Button />
        <Cardpayment selectedCategory={category} onCategorySelect={selectCategory} />
        <ProductCard
          searchTerm={searchTerm}
          category={category}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onAddToCart={addToCart}
        />
        <Faq />
      </main>
      <Footer />
      {isCartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onQuantityChange={changeQuantity}
          onRemove={removeFromCart}
        />
      )}
    </div>
  );
}

export default App;
