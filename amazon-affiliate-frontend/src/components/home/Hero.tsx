import { Button } from "../ui/button";

export default function Hero() {

    return(
        <section className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 to-purple-100">
            <h1 className="text-4xl font-bold mb-4"> Welcome to Affiliate Hub </h1>
            <p className="text-lg mb-6 text-gray-700">
                Discover the best <span className="font-semibold"> Books </span>,
                <span className="font-semibold"> Software tools</span>,
                and <span className="font-semibold"> Fitness Products</span> handpicked for you
            </p>

            <Button> Explore Products </Button>

        </section>
    )
}