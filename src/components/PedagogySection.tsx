import roboticsLab from "@/assets/robotics-lab.jpg";
import teacherKid from "@/assets/teacher-kid.jpg";

const PedagogySection = () => {
  return (
    <section className="bg-secondary py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-12 max-w-lg">
          Beyond subjects, teaching children how to think.
        </h2>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <img src={roboticsLab} alt="Students in robotics lab" className="rounded-xl w-full h-48 object-cover" />
            <img src={teacherKid} alt="Teacher with student" className="rounded-xl w-full h-48 object-cover" />
          </div>

          <div className="lg:w-1/2 space-y-5">
            <h3 className="font-display text-2xl font-semibold text-secondary-foreground">
              Learning to question, build and solve.
            </h3>
            <p className="text-secondary-foreground/80 font-body leading-relaxed">
              AVM goes beyond traditional curricula that expect rote learning and focuses on guiding student's curiosity, practical problem-solving, creative thinking, and expression through design.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline">
              Learn more about AVM Pedagogy →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PedagogySection;
