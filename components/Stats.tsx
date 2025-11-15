import React, { useEffect, useRef, useState } from 'react';
import SoundwaveIcon from './icons/stats/SoundwaveIcon';
import DataClusterIcon from './icons/stats/DataClusterIcon';
import DevanagariIcon from './icons/stats/DevanagariIcon';
import BengaliIcon from './icons/stats/BengaliIcon';
import TamilIcon from './icons/stats/TamilIcon';
import QuoteIcon from './icons/stats/QuoteIcon';

const StatCard: React.FC<{
  icon: React.ReactNode;
  value: string;
  label: string;
  inView: boolean;
  delay: string;
}> = ({ icon, value, label, inView, delay }) => {
  return (
    <div
      className={`relative p-6 bg-white/5 border border-white/10 rounded-xl backdrop-blur-lg overflow-hidden transition-all duration-700 ease-out ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: delay }}
    >
        <div className="absolute -top-4 -left-4 w-16 h-16 bg-purple-500/10 rounded-full blur-2xl"></div>
        <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-4 h-10 flex items-center">{icon}</div>
            <p className="text-3xl md:text-4xl font-bold text-white">{value}</p>
            <p className="text-sm text-gray-400 mt-1">{label}</p>
        </div>
    </div>
  );
};

const Stats: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
            }
        },
        {
            threshold: 0.2,
        }
        );

        if (sectionRef.current) {
        observer.observe(sectionRef.current);
        }

        return () => {
        if (sectionRef.current) {
            // eslint-disable-next-line react-hooks/exhaustive-deps
            observer.unobserve(sectionRef.current);
        }
        };
    }, []);

  return (
    <section ref={sectionRef} id="stats" className="py-20 sm:py-32 bg-[#0c0a18]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Testimonial / Quote */}
          <div className="lg:col-span-2">
             <div className={`relative transition-opacity duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}>
                <QuoteIcon className="absolute -top-8 -left-8 w-24 h-24 text-purple-500/20" />
                <blockquote className="relative text-2xl font-semibold text-white leading-snug">
                    “The AI's ability to understand regional accents is a game-changer. Our customer satisfaction has improved by over 40%.”
                </blockquote>
                <p className="mt-6 text-gray-400">— Head of Operations, Nexus Corp</p>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-6">
            <StatCard
                icon={<SoundwaveIcon className={`w-10 h-10 text-purple-400 ${inView ? 'anim-soundwave' : ''}`} />}
                value="95%"
                label="Sentiment Accuracy"
                inView={inView}
                delay="100ms"
            />
            <StatCard
                icon={
                    <div className="flex items-center gap-2">
                        <div className={`transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '300ms'}}>
                            <DevanagariIcon className="w-8 h-8 text-purple-400" />
                        </div>
                        <div className={`transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
                            <BengaliIcon className="w-8 h-8 text-purple-400" />
                        </div>
                        <div className={`transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '500ms'}}>
                            <TamilIcon className="w-8 h-8 text-purple-400" />
                        </div>
                    </div>
                }
                value="12+"
                label="Indian Languages Supported"
                inView={inView}
                delay="200ms"
            />
            <StatCard
                icon={<DataClusterIcon className={`w-10 h-10 text-purple-400 ${inView ? 'anim-cluster' : ''}`} />}
                value="<150ms"
                label="Average Response Time"
                inView={inView}
                delay="300ms"
            />
             <StatCard
                icon={<SoundwaveIcon className={`w-10 h-10 text-purple-400 ${inView ? 'anim-soundwave' : ''}`} />}
                value="80%"
                label="Reduction in Call Wait Time"
                inView={inView}
                delay="400ms"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;