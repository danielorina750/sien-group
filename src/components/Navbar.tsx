import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight, ArrowUp, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Sectors", path: "/sectors" },
  { label: "Projects", path: "/projects" },
  { label: "Newsletter", path: "/newsletter" },
  { label: "Contact", path: "/contact" },
];

const dropdownContent: Record<string, { title: string; description: string; items: { label: string; desc: string; path: string }[] }> = {
  "/about": {
    title: "About SIEN Group",
    description: "An integrated infrastructure firm delivering architectural, engineering and construction services across East Africa since inception.",
    items: [
      { label: "Our Story", desc: "How SIEN Group was founded and our journey across East Africa.", path: "/about" },
      { label: "Leadership", desc: "Meet Arch. Joash Obare, Eng. Wycliff Bokea and Eng. Ben Ali.", path: "/about" },
      { label: "Presence", desc: "Operations across Kenya, Uganda, Tanzania and DRC.", path: "/about" },
    ],
  },
  "/sectors": {
    title: "Our Sectors",
    description: "We deliver across healthcare, industrial, residential and purpose-built student accommodation sectors.",
    items: [
      { label: "Healthcare", desc: "Modern medical facilities designed for patient wellbeing and efficiency.", path: "/sectors" },
      { label: "Industrial", desc: "Scalable industrial facilities engineered for long-term performance.", path: "/sectors" },
      { label: "Residential & PBSA", desc: "Contemporary living spaces and student accommodation.", path: "/sectors" },
    ],
  },
  "/projects": {
    title: "Featured Projects",
    description: "A portfolio of landmark infrastructure projects delivered with precision across the region.",
    items: [
      { label: "All Projects", desc: "Browse our complete portfolio of completed and ongoing works.", path: "/projects" },
      { label: "Case Studies", desc: "In-depth look at our most impactful infrastructure projects.", path: "/projects" },
    ],
  },
  "/newsletter": {
    title: "Newsletter & Insights",
    description: "Stay informed with the latest updates, industry insights and project news from SIEN Group.",
    items: [
      { label: "Latest Updates", desc: "Regular updates on our projects and industry developments.", path: "/newsletter" },
      { label: "Subscribe", desc: "Join our mailing list for quarterly insights and news.", path: "/newsletter" },
    ],
  },
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setActiveDropdown(null);
    setOpen(false);
  }, [location.pathname]);

  const handleMouseEnter = (path: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (dropdownContent[path]) {
      setActiveDropdown(path);
    }
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  const handleDropdownEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const dropdown = activeDropdown ? dropdownContent[activeDropdown] : null;

  return (
    <>
      {/* Top navbar — hides on scroll */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-hero/95 backdrop-blur-md border-b border-hero-foreground/10 transition-transform duration-500 ${
          scrolled ? "-translate-y-full" : "translate-y-0"
        }`}
        onMouseLeave={handleMouseLeave}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-24">
          <Link to="/" className="text-hero-foreground font-heading text-3xl font-bold tracking-tight">
            SIEN <span className="text-primary">Group</span>
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <div
                key={link.path}
                onMouseEnter={() => handleMouseEnter(link.path)}
                className="relative"
              >
                <Link
                  to={link.path}
                  className={`text-base tracking-wide transition-colors duration-200 py-2 ${
                    location.pathname === link.path || activeDropdown === link.path
                      ? "text-primary font-medium"
                      : "text-hero-foreground/70 hover:text-hero-foreground"
                  }`}
                >
                  {link.label}
                </Link>
                {/* Active indicator triangle */}
                {activeDropdown === link.path && (
                  <div className="absolute left-1/2 -translate-x-1/2 -bottom-[25px] w-0 h-0 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-background z-[60]" />
                )}
              </div>
            ))}
            <Link
              to="/contact"
              className="ml-4 px-6 py-3 text-base font-medium rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-hero-foreground"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop dropdown mega-menu */}
        {dropdown && (
          <div
            className="hidden lg:block absolute top-full left-0 right-0 animate-fade-in"
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className="bg-background rounded-2xl shadow-2xl border border-border p-10 mt-2">
                <div className="grid grid-cols-[1fr_1fr_1fr] gap-8">
                  {/* Left: Title & description */}
                  <div className="pr-8 border-r border-border">
                    <h3 className="font-heading text-3xl font-semibold text-foreground mb-4 leading-tight">
                      {dropdown.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {dropdown.description}
                    </p>
                    <Link
                      to={activeDropdown!}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                    >
                      <span className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                        <ArrowUpRight size={14} className="text-primary-foreground" />
                      </span>
                      View all
                    </Link>
                  </div>

                  {/* Right: Items grid */}
                  <div className="col-span-2 grid grid-cols-2 gap-4">
                    {dropdown.items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.path}
                        className="group bg-secondary/60 hover:bg-secondary rounded-xl p-6 transition-all duration-300"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-heading text-lg font-semibold text-foreground">
                            {item.label}
                          </h4>
                          <ArrowRight
                            size={16}
                            className="text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all mt-1"
                          />
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {item.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-hero border-t border-hero-foreground/10 px-6 py-8 animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`block py-3 text-lg ${
                  location.pathname === link.path
                    ? "text-primary font-medium"
                    : "text-hero-foreground/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Floating bottom bar — appears on scroll */}
      <div
        className={`fixed bottom-6 left-0 right-0 z-50 px-6 transition-all duration-500 ${
          scrolled ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center gap-3 px-6 py-3 text-sm font-semibold uppercase tracking-wider rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-foreground shadow-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
            style={{ textShadow: "0 0 8px rgba(0,0,0,0.1)" }}
          >
            Send Inquiry <ArrowUpRight size={14} />
          </Link>

          <div className="hidden lg:flex items-center gap-0 bg-white/15 backdrop-blur-xl rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-white/20 px-1.5 py-1.5">
            {navLinks.slice(0, 4).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-200 ${
                  location.pathname === link.path
                    ? "bg-white/25 text-foreground shadow-sm"
                    : "text-foreground/70 hover:text-foreground hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hidden lg:flex w-11 h-11 rounded-full bg-primary text-primary-foreground items-center justify-center hover:bg-primary/90 transition-colors shadow-lg"
          >
            <ArrowUp size={18} />
          </button>
        </div>

        <div className="lg:hidden flex items-center justify-between">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-foreground shadow-lg"
          >
            Inquiry <ArrowUpRight size={12} />
          </Link>
          <div className="flex items-center gap-0 bg-white/15 backdrop-blur-xl rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-white/20 px-1 py-1">
            {[navLinks[0], navLinks[2], navLinks[3], navLinks[5]].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-xs font-medium rounded-full transition-all ${
                  location.pathname === link.path
                    ? "bg-white/25 text-foreground shadow-sm"
                    : "text-foreground/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
