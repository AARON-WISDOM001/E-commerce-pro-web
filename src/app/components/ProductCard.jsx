"use client";
// @ts-nocheck
import { useCart } from "@/app/context/CartContext"; // ✅ fixed path

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  if (!product) return null; // guard against undefined data

  return (
    <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-200 flex flex-col items-center text-center">
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="rounded-md mb-4 w-full h-48 object-cover"
      />

      {/* Product Name */}
      <h2 className="text-lg font-bold uppercase tracking-wide mb-2">
        {product.name}
      </h2>

      {/* Product Price */}
      <p className="text-gray-600 mb-4 font-semibold">
        ${product.price.toLocaleString()}
      </p>

      {/* Add to Cart Button */}
      <button
        onClick={() => addToCart(product)}
        className="bg-[#D87D4A] hover:bg-[#FBAF85] text-white px-6 py-2 rounded-md uppercase tracking-widest text-sm transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
