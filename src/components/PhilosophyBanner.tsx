import danceClass from "@/assets/dance-class.jpg";

const PhilosophyBanner = () => {
  return (
    <section className="relative h-[350px] md:h-[400px] overflow-hidden">
      <img
        src={danceClass}
        alt="Students in cultural activities"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/40 flex items-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground max-w-md leading-snug">
            Indian ethos, global abilities.
            <br />
            <span className="text-secondary italic font-normal text-2xl md:text-3xl">AVM's unique approach.</span>
          </h2>
        </div>
      </div>
    </section>
  );
};

export default PhilosophyBanner;
