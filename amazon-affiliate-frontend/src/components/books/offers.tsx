import backImgShop from "../../assets/shop.jpg";

export default function Offers() {
  return (
    <section
      className="relative h-screen flex items-center justify-center bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${backImgShop})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-2xl">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg">
          Discover the Best Deals on Amazon
        </h1>
        <p className="mt-4 text-lg text-gray-200">
          Handpicked products, honest reviews, and the latest trending items — 
          all in one place. Start your shopping journey today and unlock 
          amazing offers from Amazon.
        </p>
        <button className="mt-6 px-6 py-3 bg-red-600 text-black font-semibold rounded-xl shadow-lg hover:bg-red-700 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}
