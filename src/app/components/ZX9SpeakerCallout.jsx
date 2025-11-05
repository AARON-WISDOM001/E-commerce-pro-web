"use client";

import Image from "next/image";
import Link from "next/link";

export default function ZX9Section() {
  return (
    <section className="mx-6 lg:mx-20 my-20 relative overflow-hidden">
      {/* Orange rounded card */}
      <div className="bg-[#D87D4A] text-white rounded-2xl">
        {/* Decorative rings */}
        <div className="pointer-events-none absolute left-1/4 top-1/2 -translate-y-1/2 -translate-x-1/2">
          <div className="w-[472px] h-[472px] bg-white/10 rounded-full"></div>
        </div>
        <div className="pointer-events-none absolute left-1/4 top-1/2 -translate-y-1/2 -translate-x-1/2">
          <div className="w-[944px] h-[944px] bg-white/5 rounded-full -translate-x-1/4"></div>
        </div>

        {/* Content area: image left, text right on md+ */}
        <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center md:items-stretch gap-8 relative z-10">
          {/* Left: Image (large, intentionally cropped) */}
          <div className="md:w-1/2 w-full flex justify-center md:justify-start overflow-visible">
            <div className="relative w-[420px] md:w-[520px] h-[420px] md:h-[520px] -mt-6 md:-mt-12">
              <Image
                src="/assets/products/Speaker.png"
                alt="ZX9 speaker product image"
                fill
                sizes="(max-width: 768px) 80vw, 40vw"
                className="object-cover scale- translate-y- mt-20 shadow  border-0"
                priority
              />
            </div>
          </div>

          {/* Right: Text block */}
          <div className="md:w-1/2 w-full text-center md:text-left flex flex-col justify-center items-center md:items-start gap-6">
            <h2 className="uppercase text-sm tracking-[0.6em] text-white/90">
              New Product
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold uppercase leading-tight">
              XX99 MARK II HEADPHONES
            </h3>
            <p className="max-w-md text-white/90 leading-relaxed">
              Experience natural, lifelike audio and exceptional build quality
              made for the passionate music enthusiast.
            </p>

            <Link
              href="#"
              className="mt-4 bg-black hover:bg-[#222] text-white py-3 px-6 tracking-wider uppercase text-sm"
            >
              See Product
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
