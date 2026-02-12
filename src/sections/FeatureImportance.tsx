import { useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, Cpu } from 'lucide-react';

const predictors = [
  { name: 'Region (ABCA)', importance: 95, color: '#1a6aff' },
  { name: 'Area', importance: 82, color: '#4353fa' },
  { name: 'Month (Apr/May)', importance: 76, color: '#00d4ff' },
  { name: 'Revised Hardware', importance: 68, color: '#00d084' },
  { name: '7-Day Severity Avg', importance: 61, color: '#ff9500' },
];

const insights = [
  {
    icon: MapPin,
    title: 'ABCA Region',
    description: 'Shows 3x higher failure rates compared to other regions',
    color: '#1a6aff',
  },
  {
    icon: Calendar,
    title: 'Seasonality',
    description: 'April-May correlates with peak failure occurrences',
    color: '#00d4ff',
  },
  {
    icon: Cpu,
    title: 'Hardware Revisions',
    description: 'Rev2 hardware has higher failure probability',
    color: '#00d084',
  },
];

export function FeatureImportance() {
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
      ref={sectionRef}
      className="py-24 lg:py-32 bg-[#0a0a0a] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Chart */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <span className="text-xs uppercase tracking-[0.2em] text-[#1a6aff] mb-4 block">
              Key Insights
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              What Drives System{' '}
              <span className="text-gradient">Failures?</span>
            </h2>
            <p className="text-white/60 mb-10">
              Our model identified the top predictors of system failure through
              feature importance analysis.
            </p>

            {/* Bar Chart */}
            <div className="space-y-5">
              {predictors.map((predictor, index) => (
                <div
                  key={predictor.name}
                  className={`transition-all duration-700 ${
                    isVisible
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white/80">{predictor.name}</span>
                    <span className="text-sm font-semibold" style={{ color: predictor.color }}>
                      {predictor.importance}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${predictor.importance}%` : '0%',
                        backgroundColor: predictor.color,
                        transitionDelay: `${400 + index * 100}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Insights */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="space-y-6">
              {insights.map((insight, index) => {
                const Icon = insight.icon;
                return (
                  <div
                    key={insight.title}
                    className={`p-6 rounded-2xl glass transition-all duration-500 hover:-translate-y-1 hover:border-white/20 ${
                      isVisible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${500 + index * 100}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${insight.color}15` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: insight.color }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">
                          {insight.title}
                        </h3>
                        <p className="text-white/60 text-sm">{insight.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional Context */}
            <div
              className={`mt-8 p-6 rounded-2xl bg-[#1a6aff]/10 border border-[#1a6aff]/20 transition-all duration-700 delay-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="text-sm text-white/70">
                <span className="text-[#1a6aff] font-semibold">Key Finding:</span>{' '}
                Region and Seasonality emerged as the strongest predictors,
                suggesting environmental factors significantly impact system reliability.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
