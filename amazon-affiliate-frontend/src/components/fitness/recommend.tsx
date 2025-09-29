import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { ExternalLink } from "lucide-react";

// Import your images (replace with your actual image paths)
import gym1 from "../../assets/gym1.jpg";
import gym2 from "../../assets/gym2.jpg"; 
import gym3 from "../../assets/gym3.png";
import gym4 from "../../assets/gym4.png";
import gym5 from "../../assets/gym5.png";
import gym6 from "../../assets/gym6.png";
import gym7 from "../../assets/gym7.jpg";
import gym8 from "../../assets/gym8.png"

export default function Recommend() {
  const recommendedProducts = [
    {
      id: 1,
      title: "Debossed Camo SS Tee",
      price: "89,000 TZS",
      image: gym3,
      category: "T-Shirts",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_1?tag=YOUR_AFFILIATE_ID"
    },
    {
      id: 2,
      title: "Debossed Camo Short 5",
      price: "112,000 TZS",
      image: gym4,
      category: "Shorts",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_2?tag=YOUR_AFFILIATE_ID"
    },
    {
      id: 3,
      title: "Fundamental Fleece Hood",
      price: "75,000 TZS",
      image: gym5,
      category: "Hoodies",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_3?tag=YOUR_AFFILIATE_ID"
    },
    {
      id: 4,
      title: "Fundamental Fleece Jogger",
      price: "145,000 TZS",
      image: gym4,
      category: "Pants",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_4?tag=YOUR_AFFILIATE_ID"
    },
    {
      id: 5,
      title: "Fundamental Jersey Tee",
      price: "128,000 TZS",
      image: gym5,
      category: "T-Shirts",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_5?tag=YOUR_AFFILIATE_ID"
    },
    {
      id: 6,
      title: "Fundamental Fleece Short",
      price: "95,000 TZS",
      image: gym6,
      category: "Shorts",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_6?tag=YOUR_AFFILIATE_ID"
    },
    {
      id: 7,
      title: "Debossed Camo Tee",
      price: "105,000 TZS",
      image: gym7,
      category: "T-Shirts",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_7?tag=YOUR_AFFILIATE_ID"
    },
    {
      id: 8,
      title: "Training Sweatpants",
      price: "135,000 TZS",
      image: gym8,
      category: "Pants",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_8?tag=YOUR_AFFILIATE_ID"
    },
    {
      id: 9,
      title: "Gym Stringer Tank",
      price: "68,000 TZS",
      image: gym1,
      category: "Tanks",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_9?tag=YOUR_AFFILIATE_ID"
    },
    {
      id: 10,
      title: "Premium Gym Shorts",
      price: "98,000 TZS",
      image: gym2,
      category: "Shorts",
      affiliateLink: "https://www.amazon.com/dp/PRODUCT_ID_10?tag=YOUR_AFFILIATE_ID"
    }
  ];

  const handleBuyNow = (affiliateLink: string) => {
    // Open affiliate link in new tab
    window.open(affiliateLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="py-12 flex flex-col gap-12 justify-center items-center">
      <h2 className="font-semibold text-3xl text-center">
        RECOMMENDED FOR YOU
      </h2>

      {/* Carousel */}
      <div className="w-full max-w-7xl px-6">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 3000,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {recommendedProducts.map((product) => (
              <CarouselItem 
                key={product.id} 
                className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <div className="relative group overflow-hidden cursor-pointer rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow bg-white">
                  {/* Image Container with Larger Dimensions */}
                  <div className="w-full h-96 overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="text-xs font-medium text-white bg-black/70 px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="font-bold text-lg line-clamp-2 mb-2">{product.title}</h3>
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <p className="text-gray-900 font-bold text-xl">{product.price}</p>
                      </div>
                      {/* Buy Now Button */}
                      <button
                        onClick={() => handleBuyNow(product.affiliateLink)}
                        className="w-full bg-black text-white py-3 px-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center gap-2 group/btn"
                      >
                        <span>Buy Now</span>
                        <ExternalLink size={16} className="group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          {/* Navigation Arrows - Larger and more prominent */}
          <div className="flex justify-center gap-4 mt-8">
            <CarouselPrevious className="relative static -translate-y-0 w-12 h-12" />
            <CarouselNext className="relative static -translate-y-0 w-12 h-12" />
          </div>
        </Carousel>
      </div>
    </div>
  );
}