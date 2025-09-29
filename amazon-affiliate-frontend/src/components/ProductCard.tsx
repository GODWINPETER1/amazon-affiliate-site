import { Button } from "./ui/button";

export interface ProductCardProps {

    title: string;
    description: string;
    image: string;
    price?: string;
    affiliateLink: string

}

export default function ProductCard({ title , description , image , price , affiliateLink }: ProductCardProps) {

    return (
        <div className="bg-white rounded-2xl w-[200px] shadow-md overflow-hidden hover:shadow-lg transition flex flex-col">
            {/* product image */}
            <img src={image} alt={title} className="h-48 w-full object-cover"/>

            {/* content */}
            <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-lg font-semibold mb-2"> {title} </h3>
                <p className="text-sm text-gray-600 mb-3 flex-1"> {description} </p>
                {price && <p className="text-md font-bold mb-3"> {price} </p>}

                {/* Affiliate Link */}
                <a href={affiliateLink} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full"> View On Amazon </Button>
                </a>

            </div>

        </div>
    )

}