import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-hero text-hero-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              SIEN <span className="text-primary">Group</span>
            </h3>
            <p className="text-hero-foreground/60 text-sm leading-relaxed">
              Infrastructure construction firm delivering architectural design, engineering, and construction management across East Africa.
            </p>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold tracking-wider uppercase mb-6 text-hero-foreground/40">Navigation</h4>
            <div className="space-y-3">
              {["Home", "About Us", "Sectors", "Projects", "Newsletter", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-").replace("about-us", "about")}`}
                  className="block text-sm text-hero-foreground/60 hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold tracking-wider uppercase mb-6 text-hero-foreground/40">Services</h4>
            <div className="space-y-3 text-sm text-hero-foreground/60">
              <p>Architectural Design</p>
              <p>Interior Design</p>
              <p>Urban & Master Planning</p>
              <p>Engineering</p>
              <p>Construction Management</p>
            </div>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold tracking-wider uppercase mb-6 text-hero-foreground/40">Contact</h4>
            <div className="space-y-4 text-sm text-hero-foreground/60">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <span>Kenya · Uganda · Tanzania · DRC</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-primary shrink-0" />
                <span>info@siengroup.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-hero-foreground/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-hero-foreground/40">
          <p>© 2026 SIEN Group. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with precision. Built with purpose.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
