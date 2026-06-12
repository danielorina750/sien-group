import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const NavigationLoader = () => {
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    setVisible(true);

    const timer = setTimeout(() => {
      setLoading(false);
      // Fade out after loading completes
      const hideTimer = setTimeout(() => setVisible(false), 400);
      return () => clearTimeout(hideTimer);
    }, 800);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (!visible) return null;

  return (
    <div
      className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-[55] transition-all duration-400 ${
        loading ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
        {/* Spinning loader */}
        <div className="relative w-5 h-5">
          <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary animate-spin" />
        </div>
        <span className="text-xs font-medium tracking-wide text-foreground/80">
          Loading
        </span>
        {/* Animated dots */}
        <span className="flex gap-0.5">
          <span className="w-1 h-1 rounded-full bg-primary animate-bounce [animation-delay:0ms]" />
          <span className="w-1 h-1 rounded-full bg-primary animate-bounce [animation-delay:150ms]" />
          <span className="w-1 h-1 rounded-full bg-primary animate-bounce [animation-delay:300ms]" />
        </span>
      </div>
    </div>
  );
};

export default NavigationLoader;
