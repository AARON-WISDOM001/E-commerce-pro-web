// app/components/BestGear.jsx

export default function BestGear() {
  return (
    <section className="max-w-6xl mx-auto px-6 mt-20 mb-32 grid md:grid-cols-2 gap-10 items-center">
      {/* Left Text */}
      <div className="text-center md:text-left space-y-6 order-2 md:order-1">
        <h2 className="text-3xl md:text-5xl font-bold uppercase leading-tight">
          Bringing you the <span className="text-[#D87D4A]">best</span> audio
          gear
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Located at the heart of New York City, Audiophile is the premier store
          for high-end headphones, earphones, speakers, and audio accessories.
          We have a large showroom and luxury demonstration rooms available for
          you to browse and experience a wide range of our products. Visit our
          store to meet some of the fantastic people who make Audiophile the
          best place to buy your portable audio equipment.
        </p>
      </div>

      {/* Right Image */}
      <div className="order-1 md:order-2">
        <img
          src="/assets/products/man.png"
          alt="Man wearing headphones - Best Audio Gear"
          className="w-full rounded-lg object-cover"
        />
      </div>
    </section>
  );
}
