import React from "react";
import BookCard from "./BookCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const authorsOfWeek = [
  {
    author: "Colleen Hoover",
    books: [
      {
        title: "It 1234 Ends With Us",
        price: "$10.99",
        image:
          "https://m.media-amazon.com/images/I/91bYsX41DVL._AC_UY436_FMwebp_QL65_.jpg",
        affiliateLink: "https://amzn.to/affiliate-hoover1",
      },
      {
        title: "It Starts With Us",
        price: "$11.49",
        image:
          "https://m.media-amazon.com/images/I/81h2gWPTYJL._AC_UY436_FMwebp_QL65_.jpg",
        affiliateLink: "https://amzn.to/affiliate-hoover2",
      },
      {
        title: "Verity",
        price: "$9.99",
        image:
          "https://m.media-amazon.com/images/I/81YOuOGFCJL._AC_UY436_FMwebp_QL65_.jpg",
        affiliateLink: "https://amzn.to/affiliate-hoover3",
      },
    ],
  },
];

export default function Author() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <section className="py-16 min-h-screen flex flex-col gap-4 items-center justify-center">
      {/* Section Title */}
      <h2 className="text-3xl sm:text-4xl font-semibold text-center">
        Best Author Of This Week
      </h2>

      {/* Divider line */}
      <hr className="w-24 h-1  bg-red-600 border-0 rounded" />

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12 px-4 sm:px-12 w-full">
        {/* Carousel Section */}
        <div>
          {authorsOfWeek.map((authorData) => {
            const nameAuthor = authorData.author;
            const authorBooks = authorData.books;

            return (
              <div key={nameAuthor} className="mb-8">
                <Carousel
                  plugins={[plugin.current]}
                  className="w-full max-w-md mx-auto"
                  onMouseEnter={plugin.current.stop}
                  onMouseLeave={plugin.current.reset}
                >
                  <CarouselContent>
                    {authorBooks.map((book) => (
                      <CarouselItem key={book.title} className="basis-full">
                        <BookCard {...book} author={nameAuthor} />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                
                </Carousel>
              </div>
            );
          })}
        </div>

        {/* Image Section */}
        <div className="flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1629124096115-97d90995157e?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Author Highlight"
            className="rounded-2xl shadow-lg max-w-xs sm:max-w-sm lg:max-w-md w-full"
          />
        </div>

        {/* Credits Section */}
    <div className="text-center mb-8">
    <h2 className="text-3xl font-bold">
      Dwayne Johnson <span className="text-gray-500 text-lg">- author</span>
    </h2>
    <p className="mt-4 text-gray-600 italic max-w-2xl mx-auto">
      "Pellentesque posuere orci lobortis scelerisque blandit. Donec id tellus 
      lacinia an, tincidunt risus ac, consequat velit."
    </p>
    <div className="mt-12">
    <h3 className="text-2xl font-bold mb-4">🏆 My Awards</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {["#1 Author", "Best Author of the Week", "#1 Seller", "Book of the Year", 
        "Icon of the Year", "Global Bestseller"].map((award, index) => (
        <div key={index} className="flex flex-col items-center">
          <div className="w-20 h-20 flex items-center justify-center rounded-full border-2 border-yellow-400 shadow-md bg-white">
            <span className="text-xs font-semibold text-yellow-600 text-center px-2">
              {award}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
  </div>

  {/* Awards */}
  

      </div>
    </section>
  );
}
