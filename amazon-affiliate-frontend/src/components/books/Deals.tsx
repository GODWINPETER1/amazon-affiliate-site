import BookCard from "./BookCard";

const newDeals = [
  {
    title: "Wild Dark Shore",
    author: "Charlotte McConaghy",
    price: "$19.99",
    image: "https://mpd-biblio-covers.imgix.net/9781250381538.jpg",  // replace with a real image URL
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Fiction",
  },
  {
    title: "The Let Them Theory",
    author: "Mel Robbins",
    price: "$24.99",
    image: "https://bookhero.co.nz/cdn/shop/files/9781401994136.jpg?crop=center&height=1200&v=1733090785&width=1200",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Self Help",
  },
  {
    title: "Sunrise on the Reaping",
    author: "Suzanne Collins",
    price: "$17.99",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1729085500i/214331246.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "YA Fantasy",
  },
  {
    title: "Onyx Storm (The Empyrean, Book 3)",
    author: "Rebecca Yarros",
    price: "$22.99",
    image: "https://www.yumpu.com/en/image/facebook/69475435.jpg",
    affiliateLink: "https://amzn.to/your-affiliate-link",
    category: "Romantasy",
  },
];


export default function Deals() {

    

    return(
        <section className="py-16 px-4 flex flex-col gap-4 items-center justify-center">
            
            <h2 className="text-4xl text-center font-semibold"> New Deals </h2>
            <hr className="bg-red-700 h-1 w-20 mt-2"></hr>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-12">
                {
                    newDeals.map((book) => (

                        <BookCard key={book.title} {...book}/>
                    ))
                }
            </div>
        </section>
    )
}