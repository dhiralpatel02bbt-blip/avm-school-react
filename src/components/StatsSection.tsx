const stats = [
  { value: "99%+", label: "ICSE score achieved by AVM students. Tops in India.", color: "bg-orange" },
  { value: "0", label: "Tolerance to unethical. Stronger. Flexible. Focus on opportunities.", color: "bg-secondary" },
  { value: "200+", label: "Extra-curricular from design thinking to certification in sports and arts.", color: "bg-secondary" },
  { value: "50+", label: "Years of excellence in education.", color: "bg-orange" },
];

const StatsSection = () => {
  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className={`${stat.color} w-32 h-32 rounded-full flex items-center justify-center mb-4`}>
                <span className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground">
                  {stat.value}
                </span>
              </div>
              <p className="text-sm text-muted-foreground font-body max-w-[180px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
