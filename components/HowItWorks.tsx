import React, { useEffect, useRef, useState } from 'react';
import StartCallIcon from './icons/flow/StartCallIcon';
import BrainIcon from './icons/flow/BrainIcon';
import SmsIcon from './icons/flow/SmsIcon';
import TransferIcon from './icons/flow/TransferIcon';
import ApiIcon from './icons/flow/ApiIcon';
import HangupIcon from './icons/flow/HangupIcon';

const flowSteps = [
  {
    icon: <StartCallIcon className="w-8 h-8 text-purple-400" />,
    title: 'Initiate Call',
    description: 'Start calls via API, CRM, or bulk uploads. The AI dials out instantly.',
  },
  {
    icon: <BrainIcon className="w-8 h-8 text-purple-400" />,
    title: 'AI Conversation',
    description: 'The agent talks to the customer, understanding language, intent, and emotion.',
  },
  {
    icon: <SmsIcon className="w-8 h-8 text-purple-400" />,
    title: 'Send SMS',
    description: 'Sends confirmation texts or links during the call based on conversation flow.',
  },
  {
    icon: <TransferIcon className="w-8 h-8 text-purple-400" />,
    title: 'Human Handoff',
    description: 'Seamlessly transfers the call to a human agent if needed, with full context.',
  },
  {
    icon: <ApiIcon className="w-8 h-8 text-purple-400" />,
    title: 'Update Systems',
    description: 'Automatically logs call details and outcomes in your CRM or database via API.',
  },
   {
    icon: <HangupIcon className="w-8 h-8 text-purple-400" />,
    title: 'End Call',
    description: 'The AI professionally concludes the call once the objective is met.',
  },
];

const FlowLine = ({ inView }: { inView: boolean }) => (
  <svg
    className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2"
    preserveAspectRatio="none"
  >
    <path
      d="M0 0.5 H1000"
      stroke="url(#line-gradient)"
      strokeWidth="2"
      strokeDasharray="8 8"
      className={`transition-all duration-1000 ease-in-out ${inView ? 'animate-flow-line' : ''}`}
      style={{ strokeDashoffset: inView ? 0 : 1000 }}
    />
     <defs>
      <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
        <stop offset="20%" stopColor="#a855f7" />
        <stop offset="80%" stopColor="#d946ef" />
        <stop offset="100%" stopColor="#d946ef" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);


const HowItWorks: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                setInView(true);
            }
        },
        { threshold: 0.3 }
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
    <section ref={sectionRef} id="how-it-works" className="py-20 sm:py-32 bg-gradient-to-b from-[#0c0a18] via-[#0c0a18] to-[#040209] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(167,139,250,0.1)_0%,_rgba(167,139,250,0)_40%)]"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center max-w-3xl mx-auto transition-opacity duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
            A Simple, Yet Powerful Workflow
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            See how AuraVoice seamlessly integrates into your operations from start to finish.
          </p>
        </div>
        
        <div className="mt-20 relative">
          <FlowLine inView={inView} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-16">
            {flowSteps.map((step, index) => (
              <div
                key={index}
                className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="relative mb-4 p-5 bg-purple-900/30 border border-purple-500/30 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                   <div className="absolute inset-0 bg-black/20 rounded-full"></div>
                   <div className="relative z-10">{step.icon}</div>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
