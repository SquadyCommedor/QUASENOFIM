import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Trophy, ArrowLeft, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedStory, { storyScenes } from '../components/AnimatedStory';
import OrderingGame from '../components/OrderingGame';

// Avatar pequeno para mostrar no topo
function MiniAvatar() {
  const [avatar, setAvatar] = useState(() => {
    const saved = localStorage.getItem('childAvatar');
    return saved ? JSON.parse(saved) : null;
  });

  if (!avatar) return null;

  const skinColors: Record<string, string> = { light: '#F5D0A9', medium: '#E0AC69', dark: '#8D5524' };
  const hairColors: Record<string, string> = { black: '#2C2C2C', brown: '#6B4226', blonde: '#F4D03F', red: '#C0392B', blue: '#3498DB', green: '#27AE60', purple: '#8E44AD', pink: '#E91E63' };
  const shirtColors: Record<string, string> = { red: '#E74C3C', blue: '#3498DB', green: '#2ECC71', yellow: '#F1C40F', purple: '#9B59B6', orange: '#E67E22', pink: '#FF69B4', cyan: '#00BCD4' };

  const skin = skinColors[avatar.skinTone] || '#F5D0A9';
  const hair = hairColors[avatar.hairColor] || '#6B4226';
  const shirt = shirtColors[avatar.shirtColor] || '#3498DB';
  const isGirl = avatar.gender === 'girl';

  return (
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
      className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-kid">
      <div className="w-8 h-8 rounded-full overflow-hidden bg-white border-2 border-sky-200">
        <svg viewBox="0 0 200 240" className="w-full h-full">
          <g>
            <ellipse cx="100" cy="200" rx="55" ry="35" fill={shirt}/>
            <rect x="88" y="145" width="24" height="25" rx="5" fill={skin}/>
            <ellipse cx="100" cy="100" rx="48" ry="52" fill={skin}/>
            {!isGirl ? (
              <path d="M52 85 Q50 55 75 45 Q100 35 125 45 Q150 55 148 85 Q145 70 130 60 Q100 50 70 60 Q55 70 52 85Z" fill={hair}/>
            ) : (
              <>
                <path d="M48 90 Q45 40 75 30 Q100 20 125 30 Q155 40 152 90 Q150 70 130 55 Q100 45 70 55 Q50 70 48 90Z" fill={hair}/>
                <ellipse cx="45" cy="110" rx="12" ry="25" fill={hair}/>
                <ellipse cx="155" cy="110" rx="12" ry="25" fill={hair}/>
              </>
            )}
            <ellipse cx="78" cy="95" rx="10" ry="12" fill="white"/>
            <circle cx="78" cy="95" r="5" fill="#4A3B2A"/>
            <ellipse cx="122" cy="95" rx="10" ry="12" fill="white"/>
            <circle cx="122" cy="95" r="5" fill="#4A3B2A"/>
            <path d="M85 120 Q100 132 115 120" stroke="#C0392B" strokeWidth="3" fill="none" strokeLinecap="round"/>
          </g>
        </svg>
      </div>
      <span className="font-comic font-bold text-xs text-text">{avatar.name}</span>
    </motion.div>
  );
}

type Stage = 'story' | 'game' | 'reward';

export default function StoryGamePage() {
  const navigate = useNavigate();
  const [stage, setStage] = useState<Stage>('story');
  const [gameScore, setGameScore] = useState(0);
  const [stars, setStars] = useState(0);

  const handleStoryComplete = () => {
    setStage('game');
  };

  const handleGameComplete = (score: number) => {
    setGameScore(score);
    const s = score >= 90 ? 3 : score >= 60 ? 2 : 1;
    setStars(s);
    setStage('reward');
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Barra de progresso */}
      <div className="glass border-b-2 border-sky-100 p-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <motion.button onClick={() => navigate('/child')} whileTap={{ scale: 0.9 }}
            className="flex items-center gap-2 text-text-light hover:text-sky-500 font-comic font-bold">
            <ArrowLeft size={20}/> Início
          </motion.button>

          <div className="flex items-center gap-2">
            {(['story', 'game', 'reward'] as Stage[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-comic font-bold text-xs ${
                  stage === s ? 'bg-sky-400 text-white shadow-kid' :
                  (s === 'story' || (s === 'game' && stage === 'reward')) ? 'bg-mint-100 text-mint-500' : 'bg-sky-50 text-sky-200'
                }`}>
                  {s === 'story' && <Sparkles size={14}/>}
                  {s === 'game' && <Trophy size={14}/>}
                  {s === 'reward' && <Star size={14}/>}
                </div>
                {i < 2 && <div className={`w-8 h-0.5 rounded-full ${
                  (stage === 'game' && s === 'story') || stage === 'reward' ? 'bg-mint-400' : 'bg-sky-100'
                }`}/>}
              </div>
            ))}
          </div>

          <MiniAvatar/>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {stage === 'story' && (
          <motion.div key="story" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <AnimatedStory onComplete={handleStoryComplete} onExit={() => navigate('/child')}/>
          </motion.div>
        )}
        {stage === 'game' && (
          <motion.div key="game" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-4">
            <OrderingGame scenes={storyScenes.map(s => ({ id: s.id, title: s.title, image: s.image }))}
              onComplete={handleGameComplete} onExit={() => setStage('story')}/>
          </motion.div>
        )}
        {stage === 'reward' && (
          <motion.div key="reward" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-4">
            <RewardScreen stars={stars} score={gameScore}
              onRetry={() => { setStage('game'); setGameScore(0); }}
              onHome={() => navigate('/child')}/>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RewardScreen({ stars, score, onRetry, onHome }: {
  stars: number; score: number; onRetry: () => void; onHome: () => void;
}) {
  const rewards = [
    { stars: 1, title: 'Bom Trabalho!', message: 'Conseguiste ordenar a história!', color: 'from-sky-400 to-sky-300' },
    { stars: 2, title: 'Muito Bem!', message: 'Fizeste muito bem no jogo!', color: 'from-mint-400 to-sky-400' },
    { stars: 3, title: 'Campeão/ã!', message: 'És um mestre da história do cabeleireiro!', color: 'from-peach-400 to-mint-400' },
  ];
  const reward = rewards[stars - 1] || rewards[0];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl shadow-kid-lg p-8 max-w-md w-full text-center border-4 border-sky-100">
        <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 0.5, delay: 0.3 }}
          className="text-6xl mb-4">🎉</motion.div>
        <h2 className={`font-comic font-bold text-3xl bg-gradient-to-r ${reward.color} bg-clip-text text-transparent mb-2`}>
          {reward.title}
        </h2>
        <p className="text-text-light font-comic mb-6">{reward.message}</p>
        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3].map((star) => (
            <motion.div key={star} initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ delay: 0.3 + star * 0.15, type: 'spring' }}>
              <Star size={40} className={star <= stars ? 'text-peach-400 fill-peach-400' : 'text-gray-200'}/>
            </motion.div>
          ))}
        </div>
        <div className="bg-sky-50 rounded-2xl p-4 mb-6">
          <p className="font-comic font-bold text-sky-500">Pontuação: {score}%</p>
        </div>
        <div className="flex gap-3">
          <motion.button onClick={onRetry} whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 bg-sky-100 text-sky-600 rounded-2xl font-comic font-bold hover:bg-sky-200 transition-colors">
            Jogar Outra Vez
          </motion.button>
          <motion.button onClick={onHome} whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 bg-sky-400 text-white rounded-2xl font-comic font-bold hover:bg-sky-500 transition-colors">
            Voltar ao Início
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
