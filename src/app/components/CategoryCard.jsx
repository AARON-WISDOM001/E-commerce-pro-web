"use client";
import Image from "next/image";
import Link from "next/link";

export default function CategoryCard({ name, image, link }) {
  return (
    <div className="relative flex flex-col items-center text-center pt-20 pb-8 z-20">
      {/* Half background (gray lower section) */}
      <div className="absolute bottom-0 w-full h-2/4 bg-[#F1F1F1] rounded-lg -z-10"></div>

      {/* Product Image floating above background */}
      <div className="relative w-40 h-40 mb-6">
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 33vw"
          priority
        />
      </div>

      {/* Category Name */}
      <h3 className="font-bold uppercase tracking-wider mb-2">{name}</h3>

      {/* Link */}
      <Link
        href={link}
        className="text-sm font-semibold uppercase text-gray-500 tracking-widest hover:text-[#D87D4A]"
      >
        Shop
      </Link>
    </div>
  );
}
