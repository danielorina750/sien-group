import { useState, useEffect, useCallback, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, ArrowDownRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroConstruction from "@/assets/hero-construction.jpg";
import heroHealthcare from "@/assets/hero-healthcare.jpg";
import heroResidential from "@/assets/hero-residential.jpg";
import heroPbsa from "@/assets/hero-pbsa.jpg";
import heroIndustrial from "@/assets/hero-industrial.jpg";

const slides = [
  {
    image: heroConstruction,
    label: "Engineering & Construction",
    title: "Building Africa's\nFuture",
    description: "Delivering world-class infrastructure across East Africa with precision engineering and visionary design.",
  },
  {
    image: heroHealthcare,
    label: "Healthcare",
    title: "Designing Spaces\nThat Heal",
    description: "Creating modern healthcare facilities that prioritize patient wellbeing and operational efficiency.",
  },
  {
    image: heroResidential,
    label: "Residential",
    title: "Where Vision\nMeets Living",
    description: "Crafting residential spaces that blend contemporary design with functional excellence.",
  },
  {
    image: heroPbsa,
    label: "PBSA",
    title: "Student Living,\nReimagined",
    description: "Purpose-built student accommodation designed for modern learning communities.",
  },
  {
    image: heroIndustrial,
    label: "Industrial",
    title: "Structures That\nPower Progress",
    description: "Industrial facilities engineered for performance, scalability and long-term value.",
  },
];

const SLIDE_DURATION = 6000;

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<number>(0);
  const startTimeRef = useRef<number>(Date.now());

  const goTo = useCallback((idx: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(idx);
    setProgress(0);
    progressRef.current = 0;
    startTimeRef.current = Date.now();
    setTimeout(() => setIsTransitioning(false), 800);
  }, [isTransitioning]);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  // Progress bar animation
  useEffect(() => {
    startTimeRef.current = Date.now();
    let raf: number;
    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const p = Math.min(elapsed / SLIDE_DURATION, 1);
      setProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [current]);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-screen overflow-hidden bg-hero">
      {/* Background images */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={slide.image}
            alt={slide.label}
            className="absolute inset-0 w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hero/85 via-hero/55 to-hero/30" />
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-between pb-6 pt-24">
        {/* Hero text */}
        <div className="flex-1 flex flex-col justify-center max-w-2xl">
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-hero-foreground leading-[1.08] mb-6 whitespace-pre-line">
            {slides[current].title}
          </h1>
          <p className="text-hero-foreground/70 text-lg md:text-xl max-w-md mb-10 leading-relaxed">
            {slides[current].description}
          </p>
          <div className="flex items-center gap-3 text-primary">
            <span className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
              <ArrowDownRight size={18} className="text-primary-foreground" />
            </span>
            <span className="text-hero-foreground text-sm font-medium tracking-wide">
              Scroll and discover
            </span>
          </div>
        </div>

        {/* Bottom bar: slide indicators + arrows */}
        <div className="flex items-end gap-0">
          {/* Slide tabs */}
          <div className="flex-1 grid grid-cols-5 gap-0">
            {slides.map((slide, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="text-left group relative pt-3"
              >
                {/* Progress bar */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-hero-foreground/15 overflow-hidden">
                  <div
                    className="h-full bg-primary transition-none"
                    style={{
                      width: i === current ? `${progress * 100}%` : i < current ? '100%' : '0%',
                    }}
                  />
                </div>
                <span className={`block text-xs font-body mb-1 transition-colors ${i === current ? "text-primary" : "text-hero-foreground/30"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`block text-sm font-body leading-snug transition-colors line-clamp-2 ${i === current ? "text-hero-foreground" : "text-hero-foreground/40 group-hover:text-hero-foreground/60"}`}>
                  {slide.label}
                </span>
              </button>
            ))}
          </div>

          {/* Nav arrows */}
          <div className="flex items-center gap-3 ml-6 pb-1">
            <button onClick={prev} className="w-11 h-11 rounded-full border border-hero-foreground/20 flex items-center justify-center text-hero-foreground/60 hover:border-primary hover:text-primary transition-colors">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} className="w-11 h-11 rounded-full border border-hero-foreground/20 flex items-center justify-center text-hero-foreground/60 hover:border-primary hover:text-primary transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
