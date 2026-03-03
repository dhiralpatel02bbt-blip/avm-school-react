const awards = [
  "Outstanding ICSE School Award",
  "Progressive Education Excellence",
  "Best Infrastructure Award",
  "Community Leadership Recognition",
  "Innovation in Pedagogy Award",
  "Sports Excellence Academy",
];

const RecognitionSection = () => {
  return (
    <section className="bg-primary py-20">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Recognition for AVM's<br />
          <span className="italic font-normal text-secondary">unique approach</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
          {awards.map((award, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-secondary" />
              </div>
              <p className="text-primary-foreground/80 text-xs font-body text-center max-w-[140px]">{award}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecognitionSection;
