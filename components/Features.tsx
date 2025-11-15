import React, { useState, useRef, useEffect } from 'react';
import ClientLogo1 from './icons/clients/ClientLogo1';
import ClientLogo2 from './icons/clients/ClientLogo2';
import ClientLogo3 from './icons/clients/ClientLogo3';
import ClientLogo4 from './icons/clients/ClientLogo4';
import ClientLogo5 from './icons/clients/ClientLogo5';

const featuresCube1 = [
  'Multilingual Support',
  'Human-like Voice',
  'Intelligent Routing',
  'Real-time Translation',
  'Contextual Memory',
  'Low-latency Response'
];

const featuresCube2 = [
  'Voice Biometrics Security',
  'Call Analytics & Insights',
  'Scalable Infrastructure',
  'CRM Integration',
  'Customizable Workflows',
  '24/7 Reliability'
];


const InteractiveCube: React.FC<{inView: boolean; features: string[]}> = ({ inView, features }) => {
    const CUBE_SIZE = 112; // Corresponds to w-56/h-56 
    const cubeRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: -20, y: 30 });
    const [isHovering, setIsHovering] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cubeRef.current) return;
        setIsHovering(true);
        const rect = cubeRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;

        const rotateY = 30 + (deltaX / (rect.width / 2)) * 30;
        const rotateX = -20 - (deltaY / (rect.height / 2)) * 30;

        setRotation({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        setRotation({ x: -20, y: 30 });
    };

    return (
        <div 
            className="w-56 h-56"
            style={{ perspective: '1200px' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            ref={cubeRef}
        >
          <div
            className={`relative w-full h-full transition-transform duration-300 ease-out ${!isHovering && inView ? 'animate-spin-cube' : ''}`}
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
              opacity: inView ? 1 : 0,
              transition: 'transform 0.2s ease-out, opacity 1s ease-in'
            }}
          >
            {[...Array(6)].map((_, i) => {
                 const transforms: React.CSSProperties[] = [
                    { transform: `rotateY(0deg) translateZ(${CUBE_SIZE}px)` },
                    { transform: `rotateY(180deg) translateZ(${CUBE_SIZE}px)` },
                    { transform: `rotateY(90deg) translateZ(${CUBE_SIZE}px)` },
                    { transform: `rotateY(-90deg) translateZ(${CUBE_SIZE}px)` },
                    { transform: `rotateX(90deg) translateZ(${CUBE_SIZE}px)` },
                    { transform: `rotateX(-90deg) translateZ(${CUBE_SIZE}px)` },
                ];
                const feature = features[i % features.length];
                
                return (
                    <div
                        key={i}
                        className={`absolute w-full h-full flex items-center justify-center p-4 text-center text-white font-semibold text-base bg-gradient-to-br from-gray-900 via-slate-900 to-black border border-purple-500/40 rounded-3xl`}
                        style={{...transforms[i], textShadow: '0 0 10px rgba(255, 255, 255, 0.2)'}}
                    >
                        {feature}
                    </div>
                )
            })}
          </div>
        </div>
    );
}

const Features: React.FC = () => {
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
            { threshold: 0.1 }
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

  return (
    <section ref={sectionRef} id="features" className="py-20 sm:py-32 bg-[#0c0a18] overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <div className={`text-center max-w-4xl mx-auto transition-opacity duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
            Intelligence Engineered with Powerful Features
          </h2>
          <p className="mt-4 text-gray-400">
            Every face of these cubes unlocks a capability of our AI calling agent.
          </p>
        </div>
        
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32 lg:gap-64">
            <InteractiveCube inView={inView} features={featuresCube1} />
            <InteractiveCube inView={inView} features={featuresCube2} />
        </div>

        <div className="mt-24 sm:mt-32 w-full max-w-6xl">
           <div className={`text-center transition-opacity duration-1000 delay-500 ${inView ? 'opacity-100' : 'opacity-0'}`}>
                <p className="text-gray-400 text-sm font-semibold tracking-widest uppercase">
                Trusted By
                </p>
            </div>
            <div className={`relative mt-8 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]`}>
                <div className="flex w-max animate-scroll-logos">
                {[...Array(2)].map((_, i) => (
                    <React.Fragment key={i}>
                        <div className="mx-12 flex items-center"><ClientLogo1 /></div>
                        <div className="mx-12 flex items-center"><ClientLogo2 /></div>
                        <div className="mx-12 flex items-center"><ClientLogo3 /></div>
                        <div className="mx-12 flex items-center"><ClientLogo4 /></div>
                        <div className="mx-12 flex items-center"><ClientLogo5 /></div>
                    </React.Fragment>
                ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Features;