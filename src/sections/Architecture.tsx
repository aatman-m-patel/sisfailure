import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const architecturePoints = [
  'Three independent processing legs (A, B, C)',
  'Each leg has dedicated power, processing, and I/O',
  'Hardware voter implements 2oo3 logic',
  'Communication via eComBus and Fast Tribus',
  'I/O handled by RS485 HART and IOP buses',
  'Degrades from TMR to DMR on single leg failure',
];

export function Architecture() {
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
    <section
      id="architecture"
      ref={sectionRef}
      className="py-24 lg:py-32"
      style={{
        background: 'linear-gradient(180deg, #0a0a0a 0%, #000000 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Diagram */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a2e]/50">
                <img
                  src="/images/architecture-diagram.jpg"
                  alt="2oo3 TMR Architecture"
                  className="w-full h-auto"
                />
              </div>
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-[#1a6aff]/10 blur-3xl -z-10 rounded-full" />
            </div>
          </div>

          {/* Right Column - Content */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <span className="text-xs uppercase tracking-[0.2em] text-[#1a6aff] mb-4 block">
              System Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              2oo3 Triple Modular{' '}
              <span className="text-gradient">Redundancy</span>
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Our system monitors three independent processing legs (A, B, C) with
              hardware voter logic. Each leg operates autonomously with dedicated
              power, processing, and I/O. When one leg fails, the system degrades
              from TMR to DMR, maintaining safety with reduced redundancy.
            </p>

            {/* Architecture Points */}
            <ul className="space-y-4">
              {architecturePoints.map((point, index) => (
                <li
                  key={index}
                  className={`flex items-start gap-3 transition-all duration-500 ${
                    isVisible
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-4'
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="w-5 h-5 rounded-full bg-[#00d084]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-[#00d084]" />
                  </div>
                  <span className="text-white/70 text-sm">{point}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div
              className={`mt-10 transition-all duration-700 delay-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 text-[#1a6aff] hover:text-white transition-colors group"
              >
                <span className="text-sm font-medium">See how it works</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
