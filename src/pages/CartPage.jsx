import React from "react";
import { useCart } from "../context/CartContext";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, totalAmount } = useCart();

  const isLoggedIn = false;

  return (
    <div className="bg-gray-50 min-h-screen pt-6 pb-2">
      <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row gap-6 px-4 sm:px-6">
        {/* Shopping Basket */}
        <div className="flex-1 bg-white rounded-xl shadow-md p-6 mb-6 lg:mb-0">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Shopping Basket</h2>
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <img
                src="/emptycart.jpg"
                alt="Empty Cart"
                className="w-52 mb-4"
              />
              <p className="text-gray-700 mb-1 font-medium">You don't have any orders yet.</p>
              <p className="text-blue-600 font-medium">Your cart is empty. Start shopping!</p>
            </div>
          ) : (
            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={item.id} // <-- must be unique!
                  className="flex items-center rounded-lg border border-gray-200 px-4 py-2 shadow-sm bg-white transition hover:bg-gray-50"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-md border mr-4"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{item.title}</div>
                    <div className="text-sm text-gray-500">Price: ₹{item.price.toLocaleString()}</div>
                    <div className="text-xs text-gray-400">Size: Standard</div>
                  </div>
                  <div className="flex items-center mx-2 md:mx-6 ">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                      aria-label="Decrease"
                    >
                      <FaMinus />
                    </button>
                    <span className="text-lg mx-1 font-medium">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                      aria-label="Increase"
                    >
                      <FaPlus />
                    </button>
                  </div>
                  <span className="font-semibold text-gray-900 text-lg mr-2 md:mr-6">
                    ₹{(item.price * item.qty).toLocaleString()}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700"
                    aria-label={`Remove ${item.title} from cart`}
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-[340px] bg-white rounded-xl shadow-md p-6 h-fit">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h3>
          <div className="flex justify-between items-center text-gray-700 mb-3">
            <div>Subtotal</div>
            <div>₹{totalAmount.toLocaleString()}</div>
          </div>
          <div className="flex justify-between items-center text-gray-700 mb-3">
            <div>Shipping</div>
            <div className="text-green-600">Free</div>
          </div>
          <div className="flex justify-between items-center text-lg font-semibold text-gray-900 mt-4 mb-8">
            <div>Total</div>
            <div>₹{totalAmount.toLocaleString()}</div>
          </div>
          <button
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-white text-lg font-semibold py-3 rounded-lg shadow-sm transition mb-4"
            disabled={cart.length === 0}
          >
            Proceed to Checkout
          </button>
          <button
            className="w-full bg-gray-200 text-gray-700 text-base py-2 rounded-lg font-medium hover:bg-gray-300 transition"
            disabled={!isLoggedIn}
          >
            Add Shipping Address
          </button>
          {!isLoggedIn &&
            <div className="text-xs text-gray-500 text-center mt-2">
              Login to add address
            </div>
          }
        </div>
      </div>
      {/* Footer: make sure Footer component is added below */}
    </div>
  );
}
