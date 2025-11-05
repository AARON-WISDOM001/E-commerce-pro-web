// components/Hero.jsx
export default function Hero() {
  return (
    <section className="bg-[#000] text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 flex items-center justify-between">
        {/* Left Text Section */}
        <div className="max-w-md space-y-6">
          <p className="text-sm tracking-[10px] text-gray-400 uppercase">
            New Product
          </p>
          <h1 className="text-5xl font-bold uppercase leading-tight">
            XX99 Mark II Headphones
          </h1>
          <p className="text-gray-400 leading-relaxed">
            Experience natural, lifelike audio and exceptional build quality
            made for the passionate music enthusiast.
          </p>
          <button className="bg-[#D87D4A] hover:bg-[#FBAF85] text-white uppercase tracking-wider text-sm px-6 py-3 mt-4">
            See Product
          </button>
        </div>

        {/* Right Image Section */}
        <div className="hidden md:block">
          <div className=" p-0 rounded-full shadow-lg h-10 w-10 absolute -left-20 -top-10"></div>
            
          
          <img
              src="/assets/products/BlackHeadphone.png"
              alt="XX99 Mark II Headphones"
              className="w-[450px] h-auto object-contain"
            />
        </div>
      </div>
    </section>
  );
}
