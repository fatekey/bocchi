import React from 'react';
import { Zap, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05050a] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div 
              className="flex items-center mb-6 cursor-pointer" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <Zap className="h-8 w-8 text-neon-blue mr-2" />
              <span className="font-bold text-2xl text-white">
                Bochi<span className="text-neon-pink">Tech</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed mb-6">
              ผู้นำด้านการพัฒนาซอฟต์แวร์และที่ปรึกษาด้านดิจิทัลในประเทศไทย 
              เรามุ่งเน้นการสร้างนวัตกรรมเพื่อช่วยให้ธุรกิจของคุณเติบโตอย่างก้าวกระโดด
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-neon-blue transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-neon-blue transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-neon-blue transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-neon-blue transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">ลิงก์ด่วน</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#hero" className="hover:text-neon-blue transition-colors">หน้าแรก</a></li>
              <li><a href="#features" className="hover:text-neon-blue transition-colors">บริการของเรา</a></li>
              <li><a href="#demo" className="hover:text-neon-blue transition-colors">ผลงาน</a></li>
              <li><a href="#pricing" className="hover:text-neon-blue transition-colors">แพ็กเกจ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">ฝ่ายกฎหมาย</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-neon-blue transition-colors">นโยบายความเป็นส่วนตัว</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">ข้อกำหนดการใช้งาน</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">นโยบายคุกกี้</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 border-t border-white/5 pt-8">
          <p>&copy; {new Date().getFullYear()} Bochi Tech Co., Ltd. สงวนลิขสิทธิ์.</p>
          <p className="mt-4 md:mt-0">Made with ❤️ in Bangkok, Thailand</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;