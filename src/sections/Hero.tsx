import { useEffect, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-[72px] pb-20 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center top, #1a1a2e 0%, #000000 60%)',
      }}
    >
      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div
          className="reveal opacity-0 translate-y-4 transition-all duration-700 delay-200 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          style={{ animationFillMode: 'forwards' }}
        >
          <span className="w-2 h-2 rounded-full bg-[#00d084] animate-pulse" />
          <span className="text-xs uppercase tracking-widest text-white/70">
            Schneider Electric Hackathon 2025 | Team 1729
          </span>
        </div>

        {/* Title */}
        <h1
          className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-400 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          style={{ animationFillMode: 'forwards' }}
        >
          Predict Failures
          <br />
          <span className="font-serif italic font-normal text-[#1a6aff]">
            Before They Happen
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-600 text-lg sm:text-xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed"
          style={{ animationFillMode: 'forwards' }}
        >
          Advanced Safety Instrumented System failure prediction achieving{' '}
          <span className="text-white font-semibold">92% recall</span>. Detect system
          degradation <span className="text-white font-semibold">72 hours</span> before
          critical failures occur, ensuring SIL-3 compliance and zero unplanned downtime.
        </p>

        {/* CTA Buttons */}
        <div
          className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-800 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          style={{ animationFillMode: 'forwards' }}
        >
          <Button
            onClick={() => scrollToSection('#features')}
            className="bg-[#1a6aff] hover:bg-[#0052d4] text-white rounded-full px-8 py-6 text-base font-medium transition-all duration-200 hover:scale-[1.02] group"
          >
            Explore Solution
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            onClick={() => scrollToSection('#architecture')}
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base font-medium transition-all duration-200"
          >
            <Play className="mr-2 w-4 h-4" />
            View Architecture
          </Button>
        </div>

        {/* Dashboard Image */}
        <div
          className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-1000 relative"
          style={{ animationFillMode: 'forwards' }}
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl animate-float">
            <img
              src="/images/hero-dashboard.jpg"
              alt="SIS Predictor Dashboard"
              className="w-full h-auto"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-[#1a6aff]/20 blur-3xl -z-10 rounded-full opacity-50" />
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
