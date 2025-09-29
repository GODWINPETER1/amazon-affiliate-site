import gym1 from "../../assets/gym1.jpg";
import gym2 from "../../assets/gym2.jpg";

export default function Cloth() {
  return (
    <div className="py-16 px-8 flex flex-row flex-wrap gap-6 justify-center items-center text-white text-center font-semibold text-4xl">
      
      {/* Mens */}
      <div className="relative w-[500px] h-[300px] cursor-pointer overflow-hidden group rounded-xl">
        {/* Image */}
        <img
          src={gym1}
          alt="Mens Gym"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        {/* Text */}
        <h2 className="absolute inset-0 flex items-center justify-center z-10">
          SHOP MENS
        </h2>
      </div>

      {/* Womens */}
      <div className="relative w-[500px] h-[300px] cursor-pointer overflow-hidden group rounded-xl">
        {/* Image */}
        <img
          src={gym2}
          alt="Womens Gym"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        {/* Text */}
        <h2 className="absolute inset-0 flex items-center justify-center z-10">
          SHOP WOMENS
        </h2>
      </div>

    </div>
  );
}
