"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function OrderConfirmationModal({ cart, grandTotal, onClose }) {
  const router = useRouter();
  const firstItem = cart[0];
  const remainingItemsCount = cart.length - 1;

  const handleBackToHome = () => {
    onClose();
    router.push("/");
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-8 rounded-lg max-w-sm w-full">
        {/* Success Icon */}
        <div className="mb-6">
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="32" cy="32" r="32" fill="#D87D4A" />
            <path
              d="M20.7534 33.3328L27.5868 40.1661L43.337 24.4159"
              stroke="white"
              strokeWidth="4"
            />
          </svg>
        </div>

        <h2 className="text-2xl font-bold uppercase mb-4 tracking-wider">
          Thank you for your order
        </h2>
        <p className="text-gray-600 mb-6">
          You will receive an email confirmation shortly.
        </p>

        {/* Order Summary */}
        <div className="bg-[#F1F1F1] rounded-lg overflow-hidden mb-8">
          <div className="p-6">
            {firstItem && (
              <div className="flex justify-between items-center text-sm mb-2">
                <div className="flex items-center space-x-4">
                  <Image
                    src={firstItem.image}
                    alt={firstItem.name}
                    width={30}
                    height={30}
                    className="rounded-md"
                  />
                  <div>
                    <p className="font-bold text-black">
                      {firstItem.name.split(" ").slice(0, -1).join(" ")}
                    </p>
                    <p className="text-gray-500">
                      $ {firstItem.price.toLocaleString()}
                    </p>
                  </div>
                </div>
                <span className="text-gray-500 font-bold">
                  x{firstItem.quantity}
                </span>
              </div>
            )}

            {remainingItemsCount > 0 && (
              <div className="border-t border-gray-300 pt-2 mt-2 text-center">
                <p className="text-gray-500 text-xs font-bold">
                  and {remainingItemsCount} other item(s)
                </p>
              </div>
            )}
          </div>

          {/* Grand Total */}
          <div className="bg-black p-6 rounded-b-lg flex flex-col items-start justify-center">
            <p className="text-gray-400 uppercase text-sm mb-1">Grand Total</p>
            <p className="text-white font-bold text-lg">
              $ {grandTotal.toLocaleString()}
            </p>
          </div>
        </div>

        <button
          onClick={handleBackToHome}
          className="w-full bg-[#D87D4A] hover:bg-[#FBAF85] text-white py-3 rounded-md uppercase tracking-wider text-sm font-bold"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
