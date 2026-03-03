import chessChampionship from "@/assets/chess-championship.jpg";
import danceClass from "@/assets/dance-class.jpg";
import girlElectronics from "@/assets/girl-electronics.jpg";

const newsItems = [
  {
    image: chessChampionship,
    title: "Chaturanga – Chess Championship 2025",
    desc: "AVM school student won the prestigious behind-best trophy.",
    featured: true,
  },
  {
    image: danceClass,
    title: "A celebration of Indian culture, diversity, and collaboration.",
    desc: "",
    featured: false,
  },
  {
    image: girlElectronics,
    title: "Threads of Harmony collection",
    desc: "",
    featured: false,
  },
  {
    image: null,
    title: "Students show innovation through design thinking",
    desc: "",
    featured: false,
  },
];

const NewsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display text-3xl font-bold text-foreground">News & Events</h2>
          <a href="#" className="text-primary font-semibold text-sm hover:underline">See all →</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Featured */}
          <div className="md:row-span-2 rounded-xl overflow-hidden group">
            <div className="relative h-full">
              <img src={newsItems[0].image!} alt={newsItems[0].title} className="w-full h-full min-h-[300px] object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-6">
                <h3 className="font-display text-lg font-semibold text-primary-foreground">{newsItems[0].title}</h3>
                <p className="text-primary-foreground/70 text-sm mt-1">{newsItems[0].desc}</p>
                <a href="#" className="text-secondary text-sm font-semibold mt-2 inline-block hover:underline">Read more</a>
              </div>
            </div>
          </div>

          {/* Small items */}
          {newsItems.slice(1).map((item, i) => (
            <div key={i} className="flex gap-4 items-start">
              {item.image && (
                <img src={item.image} alt={item.title} className="w-24 h-20 rounded-lg object-cover flex-shrink-0" />
              )}
              <div>
                <h4 className="font-body font-semibold text-sm text-foreground leading-snug">{item.title}</h4>
                <a href="#" className="text-primary text-xs font-semibold mt-1 inline-block hover:underline">Read more</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
