"use client";
import { useCart } from "../context/CartContext";

export default function TestProduct() {
  const { addToCart } = useCart();

  const testItem = {
    id: 1,
    name: "XX99 Mark II",
    price: 2999,
    image: "/assets/cart/image-xx99-mark-two-headphones.jpg",
  };

  return (
    <div className="p-8">
      <button
        onClick={() => addToCart(testItem)}
        className="bg-[#D87D4A] hover:bg-[#fbaf85] text-white font-semibold px-6 py-3 rounded-md"
      >
        Add to Cart
      </button>
    </div>
  );
}

