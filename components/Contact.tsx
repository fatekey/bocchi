import React from 'react';
import { Mail, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-t from-deep-dark to-[#101015]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-8">Contact Us</h2>
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
          AI生成技術に関するご質問、パートナーシップのご提案、取材のご依頼など、お気軽にお問い合わせください。
        </p>

        <div className="bg-[#1a1a24] p-8 rounded-2xl border border-white/10 shadow-lg">
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
               <Mail className="w-8 h-8 text-neon-blue" />
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-medium text-white mb-2">Email Support</h3>
              <p className="text-gray-400 mb-6">
                以下のメールアドレスまでご連絡ください。通常24時間以内に返信いたします。
              </p>
              
              <a 
                href="mailto:official@bocchirock.tech" 
                className="inline-flex items-center px-6 py-3 border border-neon-blue text-neon-blue rounded-lg hover:bg-neon-blue hover:text-deep-dark transition-all duration-300 font-bold text-lg group"
              >
                official@bocchirock.tech
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;