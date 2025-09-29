import { Button } from "../ui/button";

export interface BookCardProps {
  author: string;
  title: string;
  image: string;
  price?: string;
  affiliateLink: string;
}

export default function BookCard({
  author,
  title,
  image,
  price,
  affiliateLink,
}: BookCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl cursor-pointer transition duration-300 flex flex-col w-full group  max-w-md">
      {/* product image */}
      <div className="w-full h-80 relative transition-transform duration-500 group-hover:scale-105">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* content */}
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-sm text-gray-500 mb-1">By {author}</p>
        <h3 className="text-xl font-semibold text-gray-800 hover:text-red-600 mb-3 line-clamp-2">
          {title}
        </h3>
        {price && (
          <p className="text-lg font-bold text-indigo-600 mb-5">{price}</p>
        )}

        {/* Affiliate Link */}
        <a
          href={affiliateLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto"
        >
          <Button className="w-full cursor-pointer rounded-xl py-6 text-lg">
            View on Amazon
          </Button>
        </a>
      </div>
    </div>
  );
}
