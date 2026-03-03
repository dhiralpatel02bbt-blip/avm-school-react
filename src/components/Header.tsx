import { useState } from "react";
import { Menu, X } from "lucide-react";
import avmLogo from "@/assets/avm-logo.png";

const navItems = ["About", "Pedagogy", "Schools", "News & Events"];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 lg:px-8">
        <div className="items-center gap-2">
          <img src={avmLogo} alt="AVM Schools" className="" />
          
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              {item}
            </a>
          ))}
          <a
            href="#apply"
            className="bg-secondary text-secondary-foreground px-5 py-2 rounded-full text-sm font-semibold hover:brightness-110 transition"
          >
            Apply Now
          </a>
        </nav>

        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-primary px-6 pb-6 space-y-4">
          {navItems.map((item) => (
            <a key={item} href="#" className="block text-primary-foreground/80 hover:text-primary-foreground text-sm">
              {item}
            </a>
          ))}
          <a href="#apply" className="inline-block bg-secondary text-secondary-foreground px-5 py-2 rounded-full text-sm font-semibold">
            Apply Now
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
