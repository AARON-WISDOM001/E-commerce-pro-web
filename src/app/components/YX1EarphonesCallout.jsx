"use client";

import Link from "next/link";

export default function YX1Section() {
  return (
    <section className="mx-6 lg:mx-20 my-16 grid gap-6 lg:grid-cols-2">
      {/* Left: Product image */}
      <div
        className="rounded-2xl overflow-hidden bg-gray-200 h-[250px] lg:h-auto"
        style={{
          backgroundImage: "url('/assets/products/EarpodOpen.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          objectFit: "cover",
        }}
        aria-hidden="true"
      ></div>

      {/* Right: Text card */}
      <div className="bg-[#F1F1F1] rounded-2xl flex flex-col justify-center px-8 py-12">
        <h2 className="text-3xl font-bold tracking-widest mb-6">
          YX1 EARPHONES
        </h2>
        <Link
          href="#"
          className="border border-black hover:bg-black hover:text-white transition-all duration-200 text-sm tracking-wider py-3 px-6 w-max"
        >
          SEE PRODUCT
        </Link>
      </div>
    </section>
  );
}
