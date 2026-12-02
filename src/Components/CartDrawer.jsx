import { FiMinus, FiPlus, FiX } from "react-icons/fi";

export default function CartDrawer({ items, onClose, onQuantityChange, onRemove }) {
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="presentation">
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-black/40"
        onClick={onClose}
        aria-label="Close shopping cart"
      />
      <aside
        className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <div>
            <h2 id="cart-title" className="text-lg font-semibold text-stone-900">Your cart</h2>
            <p className="text-xs text-stone-500">{itemCount} {itemCount === 1 ? "item" : "items"}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-stone-100"
            aria-label="Close shopping cart"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {items.length ? (
            <ul className="divide-y divide-stone-100">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <img src={product.image} alt="" className="h-20 w-20 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-medium text-stone-900">{product.name}</h3>
                    <p className="mt-1 text-sm text-stone-600">${product.price.toFixed(2)}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onQuantityChange(product.id, quantity - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200"
                        aria-label={`Decrease ${product.name} quantity`}
                      >
                        <FiMinus size={13} />
                      </button>
                      <span className="min-w-4 text-center text-sm">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => onQuantityChange(product.id, quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200"
                        aria-label={`Increase ${product.name} quantity`}
                      >
                        <FiPlus size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="ml-auto text-xs text-stone-500 underline underline-offset-2 hover:text-stone-900"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-16 text-center">
              <p className="font-medium text-stone-900">Your cart is empty</p>
              <p className="mt-2 text-sm text-stone-500">Add a pair you love and it will show up here.</p>
            </div>
          )}
        </div>

        <div className="border-t border-stone-200 px-5 py-5">
          <div className="mb-4 flex justify-between text-sm">
            <span className="text-stone-600">Subtotal</span>
            <span className="font-semibold text-stone-900">${subtotal.toFixed(2)}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={!items.length}
            className="w-full rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue shopping
          </button>
          <p className="mt-3 text-center text-xs text-stone-500">Shipping and taxes calculated at checkout.</p>
        </div>
      </aside>
    </div>
  );
}
