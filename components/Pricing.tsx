import React, { useState } from 'react';
import CheckIcon from './icons/CheckIcon';

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Starter',
      price: { monthly: 29, yearly: 290 },
      description: 'For individuals and small teams getting started.',
      features: [
        '500 AI call minutes/month',
        'Basic multilingual support',
        'Standard call analytics',
        'Email support',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Pro',
      price: { monthly: 99, yearly: 990 },
      description: 'For growing businesses that need more power and flexibility.',
      features: [
        '2,500 AI call minutes/month',
        'Advanced multilingual support',
        'Emotion & tone detection',
        'CRM Integration',
        'Priority email support',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: { monthly: 'Custom', yearly: 'Custom' },
      description: 'For large organizations with custom needs and dedicated support.',
      features: [
        'Unlimited AI call minutes',
        'Voice Biometrics Security',
        'Customizable workflows',
        'Dedicated account manager',
        '24/7 premium support',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 sm:py-32 bg-gradient-to-b from-[#040209] to-[#0c0a18]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
            Flexible Pricing for Every Scale
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Choose a plan that fits your needs. All plans include our core AI voice agent features.
          </p>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="mt-12 flex justify-center items-center gap-4">
          <span className={`font-medium transition-colors ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
          <label htmlFor="billing-toggle" className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              id="billing-toggle" 
              className="sr-only peer" 
              checked={billingCycle === 'yearly'} 
              onChange={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')} 
            />
            <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
          <span className={`font-medium transition-colors ${billingCycle === 'yearly' ? 'text-white' : 'text-gray-400'}`}>
            Yearly <span className="text-sm text-green-400">(Save 20%)</span>
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-lg flex flex-col h-full transition-all duration-300 ${plan.popular ? 'border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.3)] transform md:scale-105' : 'hover:border-white/30'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 text-xs font-semibold tracking-wider text-white uppercase bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              <p className="mt-4 text-gray-400 flex-grow">{plan.description}</p>
              <div className="mt-6">
                <span className="text-5xl font-extrabold text-white">
                  {typeof plan.price[billingCycle] === 'number' ? `$${plan.price[billingCycle]}` : plan.price[billingCycle]}
                </span>
                <span className="text-gray-400 text-sm">
                  {typeof plan.price[billingCycle] === 'number' ? (billingCycle === 'monthly' ? '/mo' : '/yr') : ''}
                </span>
              </div>
              <ul className="mt-8 space-y-4 text-gray-300">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckIcon className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                 <button className={`w-full py-3 font-bold rounded-full transition-all duration-300 ease-in-out ${plan.popular ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-[0_8px_20px_rgba(168,85,247,0.25)] transform hover:scale-105' : 'bg-black/20 border border-white/20 text-white hover:bg-white/10'}`}>
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
