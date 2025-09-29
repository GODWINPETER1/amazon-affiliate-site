import { useState } from "react";

const categories = {
  Mens: [
    {
      title: "Gym Tank Top",
      image:
        "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    },
    {
      title: "Compression Shorts",
      image:
        "https://images.pexels.com/photos/3769742/pexels-photo-3769742.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    },
    {
      title: "Tracksuit Jacket",
      image:
        "https://images.pexels.com/photos/1834401/pexels-photo-1834401.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    },
    {
      title: "Running Tee",
      image:
        "https://images.pexels.com/photos/4047480/pexels-photo-4047480.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    },
  ],
  Womens: [
    {
      title: "Sports Bra",
      image:
        "https://images.pexels.com/photos/4050290/pexels-photo-4050290.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    },
    {
      title: "Yoga Leggings",
      image:
        "https://images.pexels.com/photos/7045662/pexels-photo-7045662.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    },
    {
      title: "Workout Set",
      image:
        "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    },
    {
      title: "Fitness Jacket",
      image:
        "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    },
  ],
};

export default function ClothMenu() {
  const [activeCategory, setActiveCategory] = useState<"Mens" | "Womens">("Mens");

  return (
    <div className="py-4 flex flex-col gap-12 items-center text-center">
      {/* Tabs */}
      <div className="flex gap-6">
        <button
          onClick={() => setActiveCategory("Mens")}
          className={`pb-2 font-semibold cursor-pointer ${
            activeCategory === "Mens" ? "border-b-2 border-gray-900" : "text-gray-600"
          }`}
        >
          MENS
        </button>
        <button
          onClick={() => setActiveCategory("Womens")}
          className={`pb-2 font-semibold cursor-pointer ${
            activeCategory === "Womens" ? "border-b-2 border-gray-900" : "text-gray-600"
          }`}
        >
          WOMENS
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 max-w-6xl">
        {categories[activeCategory].map((item) => (
          <div
            key={item.title}
            className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition duration-500 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
