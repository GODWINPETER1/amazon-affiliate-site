

interface NewsCardProps {
  image: string;
  author: string;
  date: string;
  title: string;
  description: string;
}

export default function NewsCard({
  image,
  author,
  date,
  title,
  description,
}: NewsCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden group transition duration-300">
      {/* Image with overlay */}
      <div className="relative w-full h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-3 text-gray-500 text-sm mb-3">
          <span>👤 {author}</span>
          <span>📅 {date}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2 hover:text-red-600 transition">
          {title}
        </h3>
        <p className="text-gray-600 mb-5">{description}</p>
        <button className="bg-red-600 text-white px-5 py-2 rounded-md hover:bg-red-700 transition">
          Read More
        </button>
      </div>
    </div>
  );
}
