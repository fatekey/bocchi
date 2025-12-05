import React from 'react';
import { Mic2, Music4, Sliders, Zap, Layers, Share2 } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: 'AI リフ・ジェネレーター',
    description: '伝説的なロックリフの構造を学習したAIが、あなただけのオリジナルのギターリフを瞬時に生成します。',
    icon: <Zap className="h-8 w-8 text-neon-blue" />,
  },
  {
    title: 'ダイナミック・ドラム',
    description: '曲の展開に合わせて、激しいフィルインから落ち着いたリズムまで、ドラムパターンを自動最適化。',
    icon: <Music4 className="h-8 w-8 text-neon-pink" />,
  },
  {
    title: 'ボーカル・シンセシス',
    description: '歌詞を入力するだけで、感情豊かなロックボーカルを生成。デスボイスからバラードまで対応。',
    icon: <Mic2 className="h-8 w-8 text-cyan-400" />,
  },
  {
    title: 'プロ級ミキシング',
    description: '各楽器の周波数を自動で調整。ガレージバンドの音源も、スタジオ品質のマスタリングへ。',
    icon: <Sliders className="h-8 w-8 text-fuchsia-400" />,
  },
  {
    title: 'マルチトラック出力',
    description: '生成された楽曲はステムデータ（パラデータ）としてエクスポート可能。DAWでの編集も自由自在。',
    icon: <Layers className="h-8 w-8 text-purple-400" />,
  },
  {
    title: '著作権フリー',
    description: '生成されたすべての楽曲の権利はあなたに帰属します。YouTubeやSpotifyでの配信も問題ありません。',
    icon: <Share2 className="h-8 w-8 text-green-400" />,
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-deep-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-neon-blue tracking-wide uppercase">Features</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            バンドメンバーは、もう探さなくていい
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
            BocchiRock Techの強力なAIエンジンが、あなたのクリエイティビティを爆発させます。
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