"use client";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import CategorySection from "@/app/components/CategorySection";
import BestGear from "@/app/components/BestGear";
import HeadPhoneHeader from "./HeadPhoneHeader";

export default function EarphonesSection() {
  return (
    <>
      <Header />
      <HeadPhoneHeader />
      <section className="bg-[#F1F1F1] py-16 px-6 lg:px-24">
        <div className="max-w-7xl mx-auto">
          {/* Earphone 1 */}
          <div className="bg-white p-6 rounded-lg shadow-md d-flex flex-row items-center gap-6 mb-12 flex-wrap lg:flex-nowrap">
            <div>
              <Image
                src="/assets/products/Earphones.png" // Replace with your earphone image
                alt="YX1 Earphones"
                width={250}
                height={250}
                className="mx-auto mb-6"
              />
            </div>
            <div>
              <p className="text-lg text-orange-500 mb-2">New Product</p>
              <h3 className="text-xl font-semibold mb-2">YX1 EARPHONES</h3>
              <p className="text-gray-600 mb-4">
                Tailor your listening experience with bespoke dynamic drivers
                from the new YX1 Wireless Earphones. Enjoy incredible
                high-fidelity sound even in noisy environments with its active
                noise cancellation feature.
              </p>
            </div>

            <Link
              href="/earphones/YX1"
              className="bg-[#D87D4A] text-white py-2 px-6 rounded-md hover:bg-[#FBAF85] transition-colors"
            >
              SEE PRODUCT
            </Link>
          </div>
        </div>
      </section>
      <CategorySection />
      <BestGear />
      <Footer />
    </>
  );
}
