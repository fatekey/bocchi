import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-t from-deep-dark to-[#101015]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">ติดต่อเรา</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            พร้อมที่จะเริ่มโปรเจกต์ใหม่กับเราหรือยัง? ส่งข้อความหาเราเพื่อขอคำปรึกษาฟรี
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="bg-neon-blue/10 p-4 rounded-xl mr-6">
                <MapPin className="w-6 h-6 text-neon-blue" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">ที่ตั้งสำนักงาน</h3>
                <p className="text-gray-400 leading-relaxed">
                  เลขที่ 123 อาคารอโศกทาวเวอร์ ชั้น 15 ถนนสุขุมวิท 21<br />
                  แขวงคลองเตยเหนือ เขตวัฒนา กรุงเทพฯ 10110
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-neon-blue/10 p-4 rounded-xl mr-6">
                <Phone className="w-6 h-6 text-neon-blue" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">เบอร์โทรศัพท์</h3>
                <p className="text-gray-400">02-123-4567</p>
                <p className="text-gray-400">จันทร์ - ศุกร์ (09:00 - 18:00)</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-neon-blue/10 p-4 rounded-xl mr-6">
                <Mail className="w-6 h-6 text-neon-blue" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">อีเมล</h3>
                <p className="text-gray-400">contact@bochi.tech</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#1a1a24] p-8 rounded-2xl border border-white/10 shadow-lg">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">ชื่อ-นามสกุล</label>
                  <input 
                    type="text" 
                    className="w-full bg-deep-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                    placeholder="กรุณากรอกชื่อ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">อีเมล</label>
                  <input 
                    type="email" 
                    className="w-full bg-deep-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">หัวข้อที่ต้องการปรึกษา</label>
                <select className="w-full bg-deep-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none">
                  <option>เลือกบริการที่คุณสนใจ</option>
                  <option>พัฒนาเว็บไซต์/ซอฟต์แวร์</option>
                  <option>โซลูชัน AI & Data</option>
                  <option>บริการคลาวด์</option>
                  <option>อื่นๆ</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">รายละเอียดเพิ่มเติม</label>
                <textarea 
                  rows={4} 
                  className="w-full bg-deep-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="บอกเราเกี่ยวกับโปรเจกต์ของคุณ..."
                ></textarea>
              </div>
              <button className="w-full bg-neon-blue hover:bg-white text-deep-dark font-bold py-4 rounded-lg transition-all duration-300 flex items-center justify-center group">
                ส่งข้อความ
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;