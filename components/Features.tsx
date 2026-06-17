import React from 'react';
import { Mic2, Music4, Sliders, Zap, Layers, Share2 } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: 'ซอฟต์แวร์เฉพาะทาง',
    description: 'ออกแบบและพัฒนาซอฟต์แวร์ที่ตอบโจทย์ธุรกิจของคุณโดยเฉพาะ เพื่อเพิ่มประสิทธิภาพในการทำงานสูงสุด',
    icon: <Zap className="h-8 w-8 text-neon-blue" />,
  },
  {
    title: 'โมบายแอปพลิเคชัน',
    description: 'สร้างประสบการณ์การใช้งานที่ยอดเยี่ยมบน iOS และ Android ด้วยเทคโนโลยีที่ทันสมัยที่สุด',
    icon: <Music4 className="h-8 w-8 text-neon-pink" />,
  },
  {
    title: 'เอไอและแมชชีนเลิร์นนิง',
    description: 'นำพลังของ AI มาช่วยในการวิเคราะห์ข้อมูลและตัดสินใจ เพื่อสร้างความได้เปรียบทางธุรกิจ',
    icon: <Mic2 className="h-8 w-8 text-cyan-400" />,
  },
  {
    title: 'โครงสร้างพื้นฐานคลาวด์',
    description: 'ย้ายและจัดการระบบของคุณบนคลาวด์ (AWS, Azure, GCP) อย่างปลอดภัยและปรับขนาดได้',
    icon: <Sliders className="h-8 w-8 text-fuchsia-400" />,
  },
  {
    title: 'โซลูชันอีคอมเมิร์ซ',
    description: 'แพลตฟอร์มการขายออนไลน์แบบครบวงจร ที่ช่วยให้ธุรกิจของคุณเติบโตในตลาดดิจิทัล',
    icon: <Layers className="h-8 w-8 text-purple-400" />,
  },
  {
    title: 'ความปลอดภัยทางไซเบอร์',
    description: 'ปกป้องข้อมูลสำคัญของธุรกิจด้วยมาตรฐานความปลอดภัยระดับสากล และการเฝ้าระวังตลอด 24 ชม.',
    icon: <Share2 className="h-8 w-8 text-green-400" />,
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-deep-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-neon-blue tracking-wide uppercase">Services</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            โซลูชันครบวงจรสำหรับธุรกิจคุณ
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
            Bochi Tech ผสมผสานเทคโนโลยีและความคิดสร้างสรรค์ เพื่อสร้างนวัตกรรมที่ยั่งยืน
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:transform hover:-translate-y-2 group"
            >
              <div className="bg-deep-dark rounded-full w-14 h-14 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;