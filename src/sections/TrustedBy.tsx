import { useEffect, useRef, useState } from 'react';

export function TrustedBy() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p
          className={`text-center text-xs uppercase tracking-[0.2em] text-white/40 mb-10 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Developed for Schneider Electric Hackathon
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-12 sm:gap-20">
          {/* Schneider Electric Logo Placeholder */}
          <div
            className={`flex items-center gap-3 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-4'
            } hover:opacity-100`}
          >
            <div className="w-10 h-10 rounded-lg bg-[#009e4d] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-white/80">
              Schneider Electric
            </span>
          </div>

          {/* BITS Pilani Logo Placeholder */}
          <div
            className={`flex items-center gap-3 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-4'
            } hover:opacity-100`}
          >
            <div className="w-10 h-10 rounded-lg bg-[#1a6aff] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-white/80">BITS Pilani</span>
          </div>

          {/* Team 1729 */}
          <div
            className={`flex items-center gap-3 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-4'
            } hover:opacity-100`}
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1a6aff] to-[#4353fa] flex items-center justify-center">
              <span className="text-white font-bold text-sm">1729</span>
            </div>
            <span className="text-xl font-semibold text-white/80">Team 1729</span>
          </div>
        </div>
      </div>
    </section>
  );
}
