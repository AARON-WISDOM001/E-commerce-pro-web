"use client";

import { useCart } from "@/app/context/CartContext";
import { X } from "lucide-react";

interface CartItem {
  id: string | number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface UseCartReturnType {
  cartItems: CartItem[];
  removeFromCart: (id: string | number) => void;
  updateQuantity: (id: string | number, quantity: number) => void;
  clearCart: () => void;
}
interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart() as UseCartReturnType;

  if (!isOpen) return null;

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-start pt-24">
      <div className="bg-white rounded-lg w-11/12 sm:w-[400px] p-6 shadow-xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
          aria-label="Close Cart"
        >
          <X size={20} />
        </button>

        <h2 className="text-lg font-bold mb-6 uppercase tracking-wide">
          Cart ({cartItems.length})
        </h2>

        {/* Cart Empty State */}
        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-sm text-center">
            Your cart is empty.
          </p>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex flex-col gap-4 mb-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center gap-4 border-b pb-2"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-gray-500 text-sm">$ {item.price}</p>
                    </div>
                  </div>

                  {/* Quantity Control */}
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, Math.max(1, item.quantity - 1))
                      }
                      className="px-3 py-1 text-sm hover:text-[#D87D4A]"
                    >
                      -
                    </button>
                    <span className="px-3 text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 text-sm hover:text-[#D87D4A]"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total and Checkout */}
            <div className="flex justify-between mb-6">
              <span className="text-gray-600 uppercase tracking-widest text-sm">
                Total
              </span>
              <span className="font-bold text-lg">
                $ {total.toLocaleString()}
              </span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={clearCart}
                className="bg-gray-300 hover:bg-gray-400 text-black font-semibold py-2 rounded-md"
              >
                Remove All
              </button>
              <button
                onClick={() => {
                  onClose();
                  window.location.href = "/checkout";
                }}
                className="bg-[#D87D4A] hover:bg-[#FBAF85] text-white font-semibold py-2 rounded-md"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
