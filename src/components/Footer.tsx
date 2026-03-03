import avmLogo from "@/assets/avm-logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex items-center gap-3">
            <img src={avmLogo} alt="AVM Schools" className="h-10 w-10 rounded-full bg-primary-foreground" />
            <span className="font-display text-lg font-bold text-primary-foreground">
              AVM<br /><span className="text-xs font-body font-normal tracking-widest text-primary-foreground/70">SCHOOLS</span>
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
            <div>
              <h4 className="font-semibold text-primary-foreground mb-3 font-body">Links</h4>
              <ul className="space-y-2 text-primary-foreground/60 font-body">
                <li><a href="#" className="hover:text-primary-foreground transition">About AVM</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition">Pedagogy & Academics</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition">Schools</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary-foreground mb-3 font-body">Support</h4>
              <ul className="space-y-2 text-primary-foreground/60 font-body">
                <li><a href="#" className="hover:text-primary-foreground transition">Work at AVM</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition">Contact us</a></li>
              </ul>
            </div>
            <div>
              <a
                href="#apply"
                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-semibold hover:brightness-125 transition inline-block"
              >
                Parent's Portal
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/10">
          <p className="text-primary-foreground/40 text-xs font-body">
            © 2025 AVM Representation through all stakeholders.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
