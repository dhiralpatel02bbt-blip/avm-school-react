import { useState } from "react";

const CTASection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  return (
    <section id="apply" className="bg-cream py-20">
      <div className="container mx-auto px-4 lg:px-8 max-w-2xl">
        <p className="text-muted-foreground font-body text-sm mb-2">Applications now open.</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8 leading-snug">
          Build your child's values<br />and future-ready abilities.
        </h2>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <select className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm bg-background text-foreground focus:ring-2 focus:ring-primary outline-none">
            <option>School Interests</option>
            <option>Bandra Campus</option>
            <option>Juhu Campus</option>
          </select>
          <input
            type="text"
            placeholder="Name"
            className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            type="tel"
            placeholder="Phone"
            className="w-full border border-border rounded-lg px-4 py-3 font-body text-sm bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              type="submit"
              className="bg-secondary text-secondary-foreground px-8 py-3 rounded-full font-semibold text-sm hover:brightness-110 transition"
            >
              Apply Now
            </button>
            <button
              type="button"
              className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition"
            >
              Download Prospectus
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CTASection;
