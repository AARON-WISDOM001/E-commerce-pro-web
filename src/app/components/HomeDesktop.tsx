// app/components/homeDesktop.jsx

export default function HomeDesktop() {
  return (
    <section className="bg-[#D87D4A] text-white rounded-lg mx-6 mt-20 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-8 py-20 relative">
        {/* Left Image */}
        <div className="relative flex justify-center md:justify-start w-full md:w-1/2 mb-10 md:mb-0">
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 md:translate-x-0 md:left-0"></div>
          <img
            src="/assets/products/Speaker.png"
            alt="ZX9 Speaker"
            className="w-[220px] md:w-[410px] h-auto object-contain"
          />
        </div>

        {/* Right Text */}
        <div className="text-center md:text-left md:w-1/2 md:pl-10 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold uppercase leading-tight">
            ZX9 Speaker
          </h2>
          <p className="text-gray-200 leading-relaxed">
            Upgrade to premium speakers that are phenomenally built to deliver
            truly remarkable sound.
          </p>
          <button className="bg-black hover:bg-[#4C4C4C] text-white uppercase tracking-wider text-sm px-6 py-3 mt-4">
            See Product
          </button>
        </div>
      </div>
    </section>
  );
}
