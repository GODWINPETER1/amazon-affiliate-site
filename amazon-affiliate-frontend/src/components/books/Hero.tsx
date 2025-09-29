import { useState, useEffect } from "react";
import hero1 from "../../assets/mission.png";
import hero2 from "../../assets/hero1.jpg";


const heroImages = [hero1, hero2];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

          useEffect(() => {
            const interval = setInterval(() => {
              setCurrentIndex((prevIndex) =>
                prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
              );
            }, 5000); // change image every 5s
            return () => clearInterval(interval);
          }, []);

  return (
    
    <div className="relative w-full h-[500px] text-white flex flex-col justify-center items-start px-8 overflow-hidden">
      {/* Background image */}
            {heroImages.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                  index === currentIndex ? "opacity-100" : "opacity-0"
                }`}
                style={{ backgroundImage: `url(${img})` }}
              ></div>
            ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative mt-24 z-10 max-w-xl">
        <p className="text-xl mb-2">Year End Sales</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Get 70% off for All Design Books
        </h1>
        <p className="mb-6">
          Explore top-rated design books and upgrade your knowledge with the best
          deals of the season.
        </p>
        <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-2xl font-semibold shadow-md">
          Shop Now
        </button>
      </div>
    </div>
  );
}
