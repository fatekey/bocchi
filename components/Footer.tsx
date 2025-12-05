import React from 'react';
import { Zap } from 'lucide-react';

const Footer: React.FC = () => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // In a real app, this would navigate to a policy page
  };

  return (
    <footer className="bg-[#05050a] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div 
            className="flex items-center mb-4 md:mb-0 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Zap className="h-6 w-6 text-neon-blue mr-2" />
            <span className="font-bold text-xl text-white">
              Bocchi<span className="text-neon-pink">Rock</span>
            </span>
          </div>
        </div>
        
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 border-t border-white/5 pt-8">
          <p>&copy; {new Date().getFullYear()} BocchiRock Tech. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" onClick={handleLinkClick} className="hover:text-gray-300">プライバシーポリシー</a>
            <a href="#" onClick={handleLinkClick} className="hover:text-gray-300">利用規約</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;