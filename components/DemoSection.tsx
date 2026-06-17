import React from 'react';
import { ExternalLink, CheckCircle } from 'lucide-react';

const projects = [
  {
    title: 'B-FinTech',
    category: 'Fintech Solution',
    description: 'ระบบจัดการการเงินและบัญชีสำหรับองค์กรขนาดใหญ่ ช่วยลดเวลาการทำงานได้กว่า 40%',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  },
  {
    title: 'ThaiMarket',
    category: 'E-commerce Platform',
    description: 'แพลตฟอร์มการขายออนไลน์ที่ออกแบบมาเพื่อผู้ประกอบการไทย รองรับการจ่ายเงินหลากหลายรูปแบบ',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  },
  {
    title: 'HealthConnect',
    category: 'Healthcare App',
    description: 'แอปพลิเคชันเชื่อมต่อผู้ป่วยกับบุคลากรทางการแพทย์แบบเรียลไทม์ พร้อมระบบนัดหมายอัตโนมัติ',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  },
  {
    title: 'LogiTrack',
    category: 'Logistics System',
    description: 'ระบบติดตามและบริหารจัดการการขนส่งอัจฉริยะ ช่วยให้การจัดส่งสินค้าเป็นเรื่องง่ายและแม่นยำ',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80'
  }
];

const DemoSection: React.FC = () => {
  return (
    <section id="demo" className="py-20 bg-gradient-to-b from-deep-dark to-[#0f0f1a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-neon-blue tracking-wide uppercase">Portfolio</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            ผลงานที่เราภาคภูมิใจ
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
            ความสำเร็จของลูกค้าคือพันธกิจสำคัญของเรา นี่คือตัวอย่างโครงการที่เราได้ร่วมสร้างสรรค์
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative bg-[#1a1a24] rounded-2xl overflow-hidden border border-white/10 hover:border-neon-blue/50 transition-all duration-500"
            >
              <div className="aspect-video w-full overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-neon-blue uppercase tracking-wider">{project.category}</span>
                  <ExternalLink className="h-5 w-5 text-gray-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-6">{project.description}</p>
                <div className="flex items-center text-sm text-gray-300 font-medium">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  โปรเจกต์เสร็จสมบูรณ์
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="inline-flex items-center px-8 py-3 border border-neon-blue text-neon-blue font-bold rounded-full hover:bg-neon-blue hover:text-deep-dark transition-all duration-300">
            ดูผลงานทั้งหมด
          </button>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;