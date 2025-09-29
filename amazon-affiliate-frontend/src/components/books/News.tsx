import NewsCard from "./NewCard";

const newsItems = [
  {
    image:
      "https://live-production.wcms.abc-cdn.net.au/daa05f2692dd8946c604c1b64ef63162?impolicy=wcms_crop_resize&cropH=450&cropW=800&xPos=0&yPos=0&width=862&height=485",
    author: "The Guardian",
    date: "September 23, 2025",
    title: "‘Brilliantly human’: Kiran Desai and David Szalay make Booker prize shortlist",
    description:
      "This year's Booker Prize shortlist features six works by established and emerging authors, emphasizing deeply human narratives and global perspectives.",
  },
  {
    image:
      "https://zamin.uz/uploads/posts/2025-09/e4c2a3345f_dizayn-bez-nazvaniya-37.webp",
    author: "NYT / Arts",
    date: "September 22, 2025",
    title: "Booker Shortlist Announced: A Global Field of Contenders",
    description:
      "The 2025 Booker shortlist includes voices from across continents, pushing literary boundaries and reflecting modern dilemmas.",
  },
  {
    image:
      "https://k-larevue.com/wp-content/thumbnails/uploads/2025/09/jb-photo_3-may_2024_720-tt-width-720-height-400-crop-1-bgcolor-ffffff-except_gif-1-post_id-23024.jpg",
    author: "Le Monde / English edition",
    date: "September 21, 2025",
    title: "Historian Tal Bruttmann’s sharp eye on the Holocaust",
    description:
      "Tal Bruttmann, an independent historian, offers new insights by re-examining archival images and free local records to deepen Holocaust understanding.",
  },
];

export default function News() {

    return(
        <section className="py-16 px-4 flex flex-col gap-4 items-center justify-center">
            <h2 className="text-center font-semibold text-4xl"> Latest News </h2>
            <hr className="w-20 h-1 bg-red-600 mt-2"></hr>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4">
                {newsItems.map((bookItem) => (
                    <NewsCard key={bookItem.title} {...bookItem}/>
                ))}

            </div>

        </section>
    )

    

}