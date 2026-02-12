import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Zap, Search } from 'lucide-react';

const stats = [
  { value: '98%', label: 'TMR→DMR Recall', color: '#00d084' },
  { value: '92%', label: 'SMR Failure Recall', color: '#1a6aff' },
  { value: '72h', label: 'Early Warning', color: '#00d4ff' },
  { value: '1.7M+', label: 'Events Processed', color: '#ff9500' },
];

const achievements = [
  {
    icon: TrendingUp,
    title: 'Near-Perfect Early Warning',
    description:
      'Achieved 98% recall for TMR→DMR degradation prediction, virtually eliminating missed failures.',
    color: '#00d084',
  },
  {
    icon: Zap,
    title: 'Data Engineering Excellence',
    description:
      'Processed 1.7M+ raw events, reducing noise by 60% without data loss through intelligent deduplication.',
    color: '#1a6aff',
  },
  {
    icon: Search,
    title: 'Root Cause Discovery',
    description:
      'Identified Region and Seasonality as top predictors, with ABCA region showing highest failure rates.',
    color: '#00d4ff',
  },
];

export function Results() {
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
      id="results"
      ref={sectionRef}
      className="py-24 lg:py-32"
      style={{
        background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #000000 70%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-xs uppercase tracking-[0.2em] text-[#1a6aff] mb-4 block">
            Results
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Proven Performance at{' '}
            <span className="font-serif italic font-normal">Scale</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center p-8 rounded-2xl glass transition-all duration-700 hover:-translate-y-1 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div
                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-white/60">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.title}
                className={`p-8 rounded-2xl glass transition-all duration-700 hover:-translate-y-1 hover:border-white/20 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${600 + index * 100}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${achievement.color}15` }}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: achievement.color }}
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {achievement.title}
                </h3>
                <p className="text-white/60 leading-relaxed text-sm">
                  {achievement.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
