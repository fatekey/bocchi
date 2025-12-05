import React from 'react';
import { Check, Mail } from 'lucide-react';
import { PricingPlan } from '../types';

const plans: PricingPlan[] = [
  {
    name: 'Professional',
    price: '要相談',
    features: [
      '無制限に生成',
      '高音質 (WAV/FLAC)',
      '商用利用ライセンス',
      'ステムデータ（パラ）書き出し',
      '優先メールサポート',
    ],
    recommended: true,
  },
  {
    name: 'Enterprise',
    price: '要相談',
    features: [
      'Professionalプランの全機能',
      '専用APIアクセス権',
      'カスタムモデルのファインチューニング',
      '著作権完全譲渡オプション',
      '専任担当者サポート (SLA付き)',
    ],
  },
];

const Pricing: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-deep-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            プランのご案内
          </h2>
          <p className="mt-4 text-xl text-gray-400">
            現在は企業様向けのサービスとして提供しております。<br/>
            導入に関するご相談は下記よりお問い合わせください。
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-transform hover:scale-105 duration-300 w-full md:max-w-md flex flex-col ${
                plan.recommended 
                  ? 'bg-[#1a1a24] border-2 border-neon-pink shadow-[0_0_30px_rgba(255,0,255,0.15)]' 
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 right-0 -mt-4 mr-4 bg-neon-pink text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-3xl font-extrabold text-white tracking-tight">{plan.price}</span>
              </div>
              <ul className="mt-8 space-y-4 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-neon-blue flex-shrink-0" />
                    <span className="ml-3 text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <a 
                  href="#contact"
                  onClick={scrollToContact}
                  className={`flex items-center justify-center w-full py-3 px-4 rounded-lg font-bold transition-colors cursor-pointer ${
                    plan.recommended
                      ? 'bg-neon-pink hover:bg-fuchsia-600 text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  お問い合わせ
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;