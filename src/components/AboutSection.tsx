import heroStudents from "@/assets/hero-students.png";
import ylwCircleEle from "@/assets/yellow-bg-img.png";
import chevronArrow from "@/assets/chevron.png";
import "./AboutSection.css";

const AboutSection = () => {
  return (
    <section className="about-sec py-20 bg-background">
      <div className="purple-bg-element" />
      <div className="about-inner container mx-auto px-4 lg:px-8 flex flex-col lg:flex-row items-center">
        <div className="hero">
          <div className="orange-circle"></div>

          <img
                    src={heroStudents}
                    alt="Students in school uniform"
                    className="about-img"
                  />
        </div>
        <div className="lg:w-1/2 space-y-5">
          <p className="text-foreground/80 font-body leading-relaxed paragraph-txt">
            AVM nurtures confident thinkers, high achievers and compassionate leaders, who face the world with integrity and purpose. We believe strong Indian values with progressive, future-ready learning are the foundation of success in a changing world.
          </p>
          <a href="#" className="inline-flex items-center font-semibold text-sm under-line-effect">
            About us <img
            src={chevronArrow}
            alt="Students in school uniform"
            className="right-arrow"
          />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
