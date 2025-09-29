import Cloth from "@/components/fitness/cloth";
import ClothMenu from "@/components/fitness/clothTwo";
import Hero from "@/components/fitness/Hero";
import Recommend from "@/components/fitness/recommend";
import Footer from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function Fitness() {


    return(
        <div>
            <Navbar/>
            <Hero/>
            <Cloth/>
            <ClothMenu/>
            <Recommend/>
            <Footer/>
        </div>
        
    )
}