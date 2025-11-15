import React, { useState } from 'react';

const faqData = [
  {
    question: 'What is an AI Calling Agent?',
    answer: 'An AI Calling Agent is an AI system that can make and receive phone calls, understand what people say, reply naturally like a human, and complete tasks like support, booking, verification, or feedback collection without needing a human operator.',
  },
  {
    question: 'How is it different?',
    answer: 'Most AI calling agents only SUPPORT Indian languages. Our AI calling agent truly UNDERSTANDS Indian accents, dialects, and Hinglish. So it talks the way real Indians talk — not textbook language.',
  },
  {
    question: 'Is it difficult to set up?',
    answer: 'No, it is not difficult to use. We will make the interface simple — the user just picks a number and starts calling. All the complexity is handled internally by the AI (language detection, accents, scheduling).',
  },
  {
    question: 'How is this more cost-effective for my organisation?',
    answer: 'By automating repetitive calls, our AI agent reduces the need for a large human workforce, cutting down on operational costs, training time, and human error. This allows you to scale your outreach and support efforts at a fraction of the cost.',
  },
  {
    question: 'What types of support does your platform offer?',
    answer: 'We offer comprehensive support including onboarding assistance, integration help with your existing CRM and systems, and 24/7 technical support. For enterprise clients, we provide a dedicated account manager to ensure your specific needs are met.',
  },
];

const VoiceWaveAnimation = () => (
    <div className="flex items-center justify-center gap-1 w-6 h-6 flex-shrink-0">
      {[...Array(4)].map((_, i) => (
        <span
          key={i}
          className="w-0.5 h-3 bg-purple-400 rounded-full"
          style={{
            animation: `voice-wave 1.2s ease-in-out infinite both`,
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );

const AccordionItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-3xl py-6 border-b border-white/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left text-lg text-gray-200 hover:text-white transition-colors duration-300"
      >
        <span className="font-medium pr-4">{question}</span>
        <div className={`relative w-5 h-5 flex-shrink-0 flex items-center justify-center transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            <span className="absolute w-full h-px bg-white transition-transform duration-300" style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}></span>
            <span className="absolute w-full h-px bg-white"></span>
        </div>
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-4 flex items-start gap-4">
            <VoiceWaveAnimation />
            <p className="text-gray-400 text-left flex-1">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-20 sm:py-32 bg-[#0c0a18]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Your questions, answered.
          </h2>
        </div>
        <div className="mt-12 flex flex-col items-center">
            {faqData.map((item, index) => (
              <AccordionItem key={index} question={item.question} answer={item.answer} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
