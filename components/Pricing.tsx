import React from 'react';
import { Check, Mail } from 'lucide-react';
import { PricingPlan } from '../types';

const plans: PricingPlan[] = [
  {
    name: 'SME Pack',
    price: 'เริ่มต้น 15,xxx',
    features: [
      'พัฒนาเว็บไซต์/Landing Page',
      'รองรับการแสดงผลทุกหน้าจอ',
      'ระบบจัดการเนื้อหา (CMS)',
      'เชื่อมต่อ Social Media',
      'ดูแลระบบพื้นฐาน 1 ปี',
    ],
  },
  {
    name: 'Corporate',
    price: '要相談',
    features: [
      'SME Pack ทุกฟีเจอร์',
      'ระบบ Web Application เฉพาะทาง',
      'เชื่อมต่อระบบ API ภายนอก',
      'SEO Optimization ขั้นสูง',
      'ระบบความปลอดภัยระดับสากล',
    ],
    recommended: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    features: [
      'Corporate ทุกฟีเจอร์',
      'ระบบ AI & Big Data Analysis',
      'Cloud Migration แบบครบวงจร',
      'ดูแลระบบแบบ 24/7 (SLA)',
      'ทีมที่ปรึกษาด้าน Tech ส่วนตัว',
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
            แพ็กเกจการให้บริการ
          </h2>
          <p className="mt-4 text-xl text-gray-400">
            เรามีโซลูชันที่เหมาะสมสำหรับธุรกิจทุกขนาด<br/>
            พร้อมให้คำปรึกษาและออกแบบตามงบประมาณของคุณ
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-center gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-transform hover:scale-105 duration-300 w-full lg:max-w-[350px] flex flex-col ${
                plan.recommended 
                  ? 'bg-[#1a1a24] border-2 border-neon-blue shadow-[0_0_30px_rgba(0,243,255,0.15)]' 
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 right-0 -mt-4 mr-4 bg-neon-blue text-deep-dark text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Recommended
                </div>
              )}
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-2xl font-extrabold text-white tracking-tight">{plan.price === '要相談' ? 'ราคาตามโปรเจกต์' : plan.price}</span>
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
                      ? 'bg-neon-blue hover:bg-white text-deep-dark'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  ขอใบเสนอราคา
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