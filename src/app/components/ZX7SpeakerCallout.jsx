"use client";

import Image from "next/image";
import Link from "next/link";

export default function ZX7SpeakerCallout() {
  return (
    <section className="mx-6 lg:mx-20 my-12">
      <div className="relative rounded-lg overflow-hidden h-[200px] flex items-center justify-between bg-[#d8d8d8] px-8 lg:px-24 py-10">
        {/* Left Content */}
        <div className="relative z-10 text-black">
          <h2 className="text-3xl font-bold tracking-widest mb-6">
            ZX7 SPEAKER
          </h2>
          <Link
            href="/ZX7SpeakerCallout"
            className="border border-black hover:bg-black hover:text-white transition-all duration-300 text-sm tracking-wider py-3 px-8 font-semibold uppercase"
          >
            See Product
          </Link>
        </div>

        {/* Right Image (big and cropped look) */}
        <div className="relative flex-shrink-0 overflow-hidden w-[420px] lg:w-[520px]">
          <Image
            src="/assets/products/ZX7SPEAKER_IMG.png"
            alt="ZX7 Speaker"
            width={700}
            height={700}
            className="object-cover -scale-x-150 scale-y-150 pb-52 translate-y-10  shadow m-0 border-0 ps-14 pt-0"
            priority
          />
        </div>
      </div>
    </section>
  );
}
