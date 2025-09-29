import { useState } from "react";
import BookCard from "./BookCard";

const books = [
  // 🔹 Cook Books
  {
    title: "Atomic Habits",
    author: "James Clear",
    price: "$12.99",
    image: "https://m.media-amazon.com/images/I/91bYsX41DVL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Cook Book",
  },
  {
    title: "Salt, Fat, Acid, Heat",
    author: "Samin Nosrat",
    price: "$18.99",
    image: "https://m.media-amazon.com/images/I/81h2gWPTYJL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Cook Book",
  },
  {
    title: "The Joy of Cooking",
    author: "Irma S. Rombauer",
    price: "$22.50",
    image: "https://m.media-amazon.com/images/I/91xxqcX0G6L._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Cook Book",
  },

  // 🔹 History
  {
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    price: "$14.49",
    image: "https://m.media-amazon.com/images/I/713jIoMO3UL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "History",
  },
  {
    title: "Guns, Germs, and Steel",
    author: "Jared Diamond",
    price: "$16.00",
    image: "https://m.media-amazon.com/images/I/91M9xPIfMUL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "History",
  },
  {
    title: "The Silk Roads: A New History of the World",
    author: "Peter Frankopan",
    price: "$19.25",
    image: "https://m.media-amazon.com/images/I/81E0hY8dJUL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "History",
  },

  // 🔹 Fantasy
  {
    title: "Harry Potter and the Sorcerer’s Stone",
    author: "J.K. Rowling",
    price: "$9.99",
    image: "https://m.media-amazon.com/images/I/81YOuOGFCJL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Fantasy",
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    price: "$11.50",
    image: "https://m.media-amazon.com/images/I/91b0C2YNSrL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Fantasy",
  },
  {
    title: "A Game of Thrones",
    author: "George R.R. Martin",
    price: "$13.49",
    image: "https://m.media-amazon.com/images/I/91dSMhdIzTL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Fantasy",
  },

  // 🔹 Romance
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: "$7.99",
    image: "https://m.media-amazon.com/images/I/81sGZkTvC4L._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Romance",
  },
  {
    title: "The Notebook",
    author: "Nicholas Sparks",
    price: "$8.99",
    image: "https://m.media-amazon.com/images/I/81t2CVWEsUL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Romance",
  },
  {
    title: "Me Before You",
    author: "Jojo Moyes",
    price: "$10.50",
    image: "https://m.media-amazon.com/images/I/91Q5dCjc2KL._AC_UY436_FMwebp_QL65_.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Romance",
  },
];



export default function Arrival() {

    const [ activeCategory , setActiveCategory ] = useState("All");

    const filteredBooks = activeCategory === "All" ? books : books.filter((book) => book.category === activeCategory)

    return(
        <section className="py-16 flex flex-col gap-4 items-center  justify-center">
            <h2 className="text-4xl md:text-4xl font-semibold text-center"> New Arrival </h2>
            <hr className=" w-20 h-1  bg-red-700"></hr>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
                <button onClick={() => setActiveCategory("All")} className="cursor-pointer bg-white hover:bg-red-700 hover:text-white transition px-4 py-2 font-medium rounded-md shadow"> All </button>
                <button onClick={() => setActiveCategory("Cook Book")} className="cursor-pointer bg-white hover:bg-red-700 hover:text-white transition px-4 py-2 font-medium rounded-md shadow"> Cook Book </button>
                <button onClick={() => setActiveCategory("History")} className="cursor-pointer bg-white hover:bg-red-700 hover:text-white transition px-4 py-2 font-medium rounded-md shadow"> History </button>
                <button onClick={() => setActiveCategory("Fantancy")} className="cursor-pointer bg-white hover:bg-red-700 hover:text-white transition px-4 py-2 font-medium rounded-md shadow"> Fantancy </button>
                <button onClick={() => setActiveCategory("Romance")} className="cursor-pointer bg-white hover:bg-red-700 hover:text-white transition px-4 py-2 font-medium rounded-md shadow"> Romance </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 sm:grid-cols-2 gap-12 mt-4 sm:px-4">
                {
                    filteredBooks.map((book) => (
                        <BookCard  key={book.author} {...book}/>
                        ))
                    }
            </div>
    
       

        </section>
    )

}