import { useEffect, useRef, useState } from 'react';
import { Database, Cog, Target, Cpu, MessageSquare } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Database,
    title: 'Data Cleaning',
    description:
      'Compiled 3 months of raw data logs, solving the "Cumulative Snapshot" duplication issue - reduced 17M rows to 7M unique events.',
    color: '#00d4ff',
  },
  {
    number: '02',
    icon: Cog,
    title: 'Feature Engineering',
    description:
      'Created "Health Signatures" with cyclical time encoding and rolling window aggregations (7-day history) to capture decay patterns.',
    color: '#1a6aff',
  },
  {
    number: '03',
    icon: Target,
    title: 'Multi-Target Definition',
    description:
      'Defined 72-hour lookahead target predicting exact system state: TMR, DMR, or Single Modular.',
    color: '#4353fa',
  },
  {
    number: '04',
    icon: Cpu,
    title: 'Model Training',
    description:
      'Trained XGBoost multi-class classifier with scale_pos_weight to handle 200:1 data imbalance. Achieved 92% recall.',
    color: '#00d084',
  },
  {
    number: '05',
    icon: MessageSquare,
    title: 'Gen AI Integration',
    description:
      'Deployed contextual AI agent that translates probability scores into human-readable engineer reports.',
    color: '#ff9500',
  },
];

export function HowItWorks() {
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
      id="how-it-works"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-20 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-xs uppercase tracking-[0.2em] text-[#1a6aff] mb-4 block">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            From Raw Data to{' '}
            <span className="font-serif italic font-normal">Predictive Intelligence</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#1a6aff] via-[#4353fa] to-transparent hidden md:block" />

          <div className="space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={step.number}
                  className={`relative grid md:grid-cols-2 gap-8 items-center transition-all duration-700 ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${200 + index * 150}ms` }}
                >
                  {/* Content - alternating sides */}
                  <div
                    className={`${isEven ? 'md:pr-16 md:text-right' : 'md:order-2 md:pl-16'}`}
                  >
                    <div
                      className={`flex items-center gap-4 mb-4 ${
                        isEven ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${step.color}15` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: step.color }} />
                      </div>
                      <span
                        className="text-4xl font-bold"
                        style={{ color: `${step.color}40` }}
                      >
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Timeline Node */}
                  <div
                    className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 bg-black z-10`}
                    style={{ borderColor: step.color }}
                  />

                  {/* Empty space for alternating layout */}
                  <div className={isEven ? 'md:order-2' : 'md:order-1'} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
