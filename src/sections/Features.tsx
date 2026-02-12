import { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Target,
  Brain,
  Layers,
  Database,
  ShieldCheck,
} from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: '72-Hour Early Warning',
    description:
      'Predict system failures 72 hours before they occur, transforming emergency repairs into planned maintenance.',
    color: '#00d4ff',
  },
  {
    icon: Target,
    title: '92% Recall Rate',
    description:
      'Industry-leading recall for critical SMR failures. Safety-first approach ensures virtually zero missed failures.',
    color: '#00d084',
  },
  {
    icon: Brain,
    title: 'Gen AI Reporting',
    description:
      'Contextual AI agent translates complex probability scores into actionable maintenance alerts for engineers.',
    color: '#1a6aff',
  },
  {
    icon: Layers,
    title: 'Multi-State Prediction',
    description:
      'Predict exact system state transitions: TMR → DMR → SMR, enabling precise maintenance planning.',
    color: '#4353fa',
  },
  {
    icon: Database,
    title: '1.7M+ Events Processed',
    description:
      'Enterprise-grade data pipeline processing millions of event logs with intelligent deduplication.',
    color: '#ff9500',
  },
  {
    icon: ShieldCheck,
    title: 'SIL-3 Compliant',
    description:
      'Meets Safety Integrity Level 3 requirements for critical industrial safety systems.',
    color: '#00d084',
  },
];

export function Features() {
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
      id="features"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-xs uppercase tracking-[0.2em] text-[#1a6aff] mb-4 block">
            Our Solution
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Intelligent Failure{' '}
            <span className="font-serif italic font-normal">Prediction</span>
          </h2>
          <p className="text-lg text-white/60">
            From reactive alerts to proactive prevention
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative p-8 rounded-2xl glass transition-all duration-500 hover:-translate-y-1 hover:border-white/20 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: feature.color }}
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-white/60 leading-relaxed text-sm">
                  {feature.description}
                </p>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${feature.color}10, transparent 70%)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
