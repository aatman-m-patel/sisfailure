import { useEffect, useRef, useState } from 'react';
import { Linkedin, Github } from 'lucide-react';

const teamMembers = [
  {
    name: 'Aatman Mayank Patel',
    role: 'Team Lead',
    avatar: 0,
    color: '#1a6aff',
  },
  {
    name: 'Taarush Rana',
    role: 'Joint Team Lead',
    avatar: 1,
    color: '#4353fa',
  },
  {
    name: 'Naveen Tayal',
    role: 'Tech Lead',
    avatar: 2,
    color: '#ff9500',
  },
  {
    name: 'Diptansu Roy',
    role: 'Software Engineer',
    avatar: 3,
    color: '#00d4ff',
  },
  {
    name: 'Maharnava Sharma',
    role: 'ML/Data Engineer',
    avatar: 4,
    color: '#00d084',
  },
  
];

export function Team() {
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
      id="team"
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
            Meet the Team
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Team <span className="font-serif italic font-normal">1729</span>
          </h2>
          <p className="text-lg text-white/60">
            BITS Pilani | Schneider Electric Hackathon 2025
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className={`group text-center transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Avatar */}
              <div className="relative mb-5 mx-auto w-24 h-24 sm:w-28 sm:h-28">
                <div
                  className="w-full h-full rounded-2xl flex items-center justify-center text-2xl font-bold text-white transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${member.color}30, ${member.color}10)`,
                    border: `2px solid ${member.color}40`,
                  }}
                >
                  {member.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                {/* Glow on hover */}
                <div
                  className="absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl"
                  style={{ backgroundColor: `${member.color}30` }}
                />
              </div>

              {/* Info */}
              <h3 className="text-sm font-semibold text-white mb-1">
                {member.name}
              </h3>
              <p className="text-xs text-white/50 mb-3">{member.role}</p>

              {/* Social Links */}
              <div className="flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="text-white/40 hover:text-white transition-colors">
                  <Linkedin className="w-4 h-4" />
                </button>
                <button className="text-white/40 hover:text-white transition-colors">
                  <Github className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Team Image */}
        <div
          className={`mt-16 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/10">
            <img
              src="/images/team-avatars.jpg"
              alt="Team 1729"
              className="w-full h-auto opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white/80 text-sm">
                Team 1729 - Building the future of predictive maintenance for
                industrial safety systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
