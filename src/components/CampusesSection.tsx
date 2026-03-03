import campusBuilding from "@/assets/campus-building.jpg";

const CampusesSection = () => {
  return (
    <section className="bg-maroon-dark py-20">
      <div className="container mx-auto px-4 lg:px-8 flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/2">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4 leading-snug">
            Four campuses.<br />One shared philosophy.
          </h2>
        </div>

        <div className="lg:w-1/2 flex flex-col md:flex-row gap-6 items-start">
          <img
            src={campusBuilding}
            alt="AVM Campus"
            className="rounded-xl w-full md:w-1/2 h-56 object-cover"
          />
          <div className="space-y-4">
            <p className="text-primary-foreground/80 text-sm font-body leading-relaxed">
              Each of AVM's thoughtfully designed campuses combines world-class infrastructure and pedagogy. Our Strategic Vision curriculum, paired with an environment designed for curiosity and excellence in teaching and encouragement at AVM's values, partnerships, and learning community.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-secondary font-semibold text-sm hover:underline">
              Our Schools →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusesSection;
