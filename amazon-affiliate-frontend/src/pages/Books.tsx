import Arrival from "@/components/books/Arrival";
import Author from "@/components/books/Author";
import Deals from "@/components/books/Deals";
import Hero from "@/components/books/Hero";
import News from "@/components/books/News";
import Offers from "@/components/books/offers";
import Footer from "@/components/Footer";
import { Navbar } from "@/components/Navbar";


export default function BooksPage() {


    return (
        <section>
            <Navbar/>
            <Hero/>
            <Arrival/>
            <Offers/>
            <Author/>
            <Deals/>
            <News/>
            <Footer/>
        </section>
    )
}