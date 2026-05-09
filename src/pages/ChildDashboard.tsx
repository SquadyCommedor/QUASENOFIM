import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Gamepad2, Scissors, Star, Trophy, Smile, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AvatarData {
  name: string;
  gender: 'boy' | 'girl';
  skinTone: string;
  hairColor: string;
  shirtColor: string;
}

export default function ChildDashboard() {
  const navigate = useNavigate();
  const [avatar, setAvatar] = useState<AvatarData | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('childAvatar');
    if (saved) {
      try { setAvatar(JSON.parse(saved)); } catch { }
    }
  }, []);

  const menuItems = [
    { icon: BookOpen, label: 'Historia', desc: 'Ver a historia animada', color: 'bg-sky-100 text-sky-500', path: '/story' },
    { icon: Gamepad2, label: 'Jogar', desc: 'Ordenar a historia', color: 'bg-mint-100 text-mint-500', path: '/story' },
    { icon: Scissors, label: 'Modo Salao', desc: 'No cabeleireiro', color: 'bg-peach-100 text-peach-500', path: '/child/salon-mode' },
    { icon: Settings, label: 'Modo Casa', desc: 'Preparacao em casa', color: 'bg-purple-100 text-purple-500', path: '/child/home-mode' },
  ];

  const stats = [
    { icon: Star, label: 'Estrelas', value: '12', color: 'text-peach-400', bg: 'bg-peach-50' },
    { icon: Trophy, label: 'Visitas', value: '3', color: 'text-sky-400', bg: 'bg-sky-50' },
    { icon: Smile, label: 'Jogos', value: '2', color: 'text-mint-400', bg: 'bg-mint-50' },
  ];

  return (
    <div className="min-h-screen bg-bg p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header - DESIGN ANTIGO */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-kid p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-sky-100 flex items-center justify-center">
              <Smile size={32} className="text-sky-400"/>
            </div>
            <div>
              <h1 className="font-comic font-bold text-2xl text-text">
                Ola, {avatar?.name || 'Amigo'}! 👋
              </h1>
              <p className="text-text-light font-comic">
                Pronto para a aventura?
              </p>
            </div>
          </div>
        </motion.div>

        {/* Estatisticas */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-kid p-4 text-center">
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                <stat.icon size={20} className={stat.color}/>
              </div>
              <p className="font-comic font-bold text-xl text-text">{stat.value}</p>
              <p className="text-xs text-text-light font-comic">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Menu - DESIGN ANTIGO com rotas corrigidas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuItems.map((item, i) => (
            <motion.button key={item.label}
              onClick={() => navigate(item.path)}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}
              className="bg-white rounded-2xl shadow-kid p-5 text-left flex items-center gap-4 hover:shadow-kid-lg transition-shadow">
              <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center`}>
                <item.icon size={28}/>
              </div>
              <div>
                <h3 className="font-comic font-bold text-lg text-text">{item.label}</h3>
                <p className="text-sm text-text-light font-comic">{item.desc}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Botao de avatar */}
        <motion.button onClick={() => navigate('/character')} whileTap={{ scale: 0.95 }}
          className="mt-6 w-full py-4 bg-gradient-to-r from-sky-400 to-mint-400 text-white rounded-2xl font-comic font-bold text-lg shadow-kid flex items-center justify-center gap-2">
          <Star size={20} /> {avatar ? 'Mudar Avatar' : 'Criar o meu Avatar'}
        </motion.button>
      </div>
    </div>
  );
}
