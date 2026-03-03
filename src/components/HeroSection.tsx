import heroStudents from "@/assets/hero-students-cutout.png";
import heroBg from "@/assets/hero-bg.png";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="relative bg-cover bg-center hero-sec " style={{ backgroundImage: `url(${heroBg})` }}>
      {/* Decorative circles */}
      <div className="yellow-circle" />
      
      <div className="purple-full-bg" />

      <div className="top-padding-hero flex flex-col lg:flex-row items-center justify-between relative z-10">
        <div className="left-part mb-10 lg:mb-0">
          <p className="text-primary-foreground text-4xl md:text-5xl lg:text-6xl mb-2">Shaping</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
            Indian leaders<br />
            <span className="space-txt font-normal">for the world.</span>
          </h1>
        </div>

        <div className=" right-part">
          <img
            src={heroStudents}
            alt="AVM Students looking ahead with confidence"
            className="w-[300px] md:w-[420px] lg:w-[553px] object-contain relative z-10"
          />
          
          <div className="orange-bg-element absolute bottom-0 -right-0 h-5 bg-orange z-10" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
