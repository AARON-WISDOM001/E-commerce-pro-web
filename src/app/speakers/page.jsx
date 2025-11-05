"use client";
import Image from "next/image";
import Link from "next/link";

export default function SpeakersSection() {
  return (
    <section className="bg-[#F1F1F1] py-16 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        {/* Speaker 1 */}
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Image
            src="/assets/products/Speaker.png" // Replace with your speaker image
            alt="ZX9 Speaker"
            width={250}
            height={250}
            className="mx-auto mb-6"
          />
          <h3 className="text-xl font-semibold mb-2">ZX9 SPEAKER</h3>
          <p className="text-gray-600 mb-4">
            Upgrade your home audio experience with the ZX9 speaker. A premium
            product designed for truly remarkable sound.
          </p>
          <Link
            href="/speakers/ZX9"
            className="bg-[#D87D4A] text-white py-2 px-6 rounded-md hover:bg-[#FBAF85] transition-colors"
          >
            SEE PRODUCT
          </Link>
        </div>

        {/* Speaker 2 */}
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Image
            src="/assets/products/ZX7Speaker_IMG.png" // Replace with your speaker image
            alt="ZX7 Speaker"
            width={250}
            height={250}
            className="mx-auto mb-6"
          />
          <h3 className="text-xl font-semibold mb-2">ZX7 SPEAKER</h3>
          <p className="text-gray-600 mb-4">
            Experience incredible sound with the ZX7 speaker. Perfect for any
            audiophile looking for premium sound quality.
          </p>
          <Link
            href="/speakers/ZX7"
            className="bg-[#D87D4A] text-white py-2 px-6 rounded-md hover:bg-[#FBAF85] transition-colors"
          >
            SEE PRODUCT
          </Link>
        </div>

        {/* Speaker 3 */}
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Image
            src="/assets/products/speaker-image-placeholder.jpg" // Replace with your speaker image
            alt="YX1 Earphones"
            width={250}
            height={250}
            className="mx-auto mb-6"
          />
          <h3 className="text-xl font-semibold mb-2">YX1 EARPHONES</h3>
          <p className="text-gray-600 mb-4">
            High-quality earphones for on-the-go music lovers. Compact and
            powerful sound with sleek design.
          </p>
          <Link
            href="/earphones/YX1"
            className="bg-[#D87D4A] text-white py-2 px-6 rounded-md hover:bg-[#FBAF85] transition-colors"
          >
            SEE PRODUCT
          </Link>
        </div>
      </div>
    </section>
  );
}
