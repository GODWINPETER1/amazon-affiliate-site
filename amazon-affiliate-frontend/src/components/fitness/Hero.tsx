import { useState, useEffect } from "react";
import hero1 from "../../assets/heroOne.jpg";
import hero2 from "../../assets/heroTwo.jpg";
import hero3 from "../../assets/heroThree.jpg"


const heroImages = [hero1, hero2 , hero3];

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
    
    <div className="relative w-full h-[550px] text-white flex flex-col justify-center items-start px-8 overflow-hidden">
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
        <p className="text-xl mb-2"> Fitness Deals of the Season </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Transform Your Body with the Best Fitness Gear 
        </h1>
        <p className="mb-6">
           Discover top-related fitness workout equipments and wellness essentials.
           Hand-picked Amazon deals to help you stay fit, healthy and motivated.
        </p>
        <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-2xl font-semibold shadow-md">
          Start Your Fitness Journey 
        </button>
      </div>
    </div>
  );
}
