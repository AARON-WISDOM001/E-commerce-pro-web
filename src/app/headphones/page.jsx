"use client";
import CategorySection from "@/app/components/CategorySection"; // Importing category section
import { useState } from "react";

export default function HeadphonesPage() {
  const [imageSrc] = useState("/mnt/data/Desktop - Category - Headphones.png"); // placeholder for image

  return (
    <div>
      {/* Hero Section (For Headphones) */}
      <section className="relative bg-black">
        <img
          src={imageSrc}
          alt="XX99 Mark II Headphones"
          className="w-full object-cover h-[500px]"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-4xl lg:text-5xl font-bold tracking-widest">
            Headphones
          </h1>
        </div>
      </section>

      {/* Category Section */}
      <section className="my-16 px-6 lg:px-24">
        <CategorySection />
      </section>

      {/* Optional: Add more sections if necessary */}
      {/* For example, related products or featured products */}
    </div>
  );
}
