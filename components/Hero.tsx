import React from 'react';
import { Play, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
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
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-neon-blue/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-pink/20 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
          <span className="block text-white mb-2">ขับเคลื่อนธุรกิจสู่</span>
          <span className="gradient-text">อนาคตดิจิทัล</span>
          <span className="block text-white mt-2">ด้วยโซลูชันอัจฉริยะ</span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
          Bochi Tech มอบนวัตกรรมซอฟต์แวร์ระดับโลก และบริการคลาวด์ที่ปรับแต่งมาเพื่อธุรกิจไทย
          ช่วยให้คุณก้าวข้ามทุกขีดจำกัดในการแข่งขันยุคใหม่
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#demo"
            onClick={(e) => scrollToSection(e, '#demo')}
            className="group flex items-center justify-center px-8 py-3 text-base font-bold rounded-full text-deep-dark bg-neon-blue hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.5)] hover:shadow-[0_0_30px_rgba(0,243,255,0.8)] cursor-pointer"
          >
            <Play className="w-5 h-5 mr-2 fill-current" />
            ดูผลงานของเรา
          </a>
          <a 
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="flex items-center justify-center px-8 py-3 text-base font-bold rounded-full text-white border border-white/20 hover:bg-white/10 transition-all duration-300 cursor-pointer"
          >
            ขอคำปรึกษาฟรี
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-8">
          <div>
            <div className="text-3xl font-bold text-white">250+</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">โครงการที่สำเร็จ</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">99.9%</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">ความพึงพอใจ</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">24/7</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">ทีมสนับสนุน</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">Global</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">มาตรฐานสากล</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;