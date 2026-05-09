import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Palette, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CharacterAvatar from '../components/CharacterAvatar';
import toast from 'react-hot-toast';

const baseCharacters = [
  { id: 'boy1', name: 'Tiago', gender: 'boy' as const },
  { id: 'boy2', name: 'Miguel', gender: 'boy' as const },
  { id: 'girl1', name: 'Sofia', gender: 'girl' as const },
  { id: 'girl2', name: 'Maria', gender: 'girl' as const },
];

const skinTones = [
  { id: 'light', label: 'Clara', color: '#F5D0A9' },
  { id: 'medium', label: 'Média', color: '#E0AC69' },
  { id: 'dark', label: 'Escura', color: '#8D5524' },
];

const hairColors = [
  { id: 'black', label: 'Preto', color: '#2C2C2C' },
  { id: 'brown', label: 'Castanho', color: '#6B4226' },
  { id: 'blonde', label: 'Loiro', color: '#F4D03F' },
  { id: 'red', label: 'Ruivo', color: '#C0392B' },
  { id: 'blue', label: 'Azul', color: '#3498DB' },
  { id: 'green', label: 'Verde', color: '#27AE60' },
  { id: 'purple', label: 'Roxo', color: '#8E44AD' },
  { id: 'pink', label: 'Rosa', color: '#E91E63' },
];

const shirtColors = [
  { id: 'red', label: 'Vermelho', color: '#E74C3C' },
  { id: 'blue', label: 'Azul', color: '#3498DB' },
  { id: 'green', label: 'Verde', color: '#2ECC71' },
  { id: 'yellow', label: 'Amarelo', color: '#F1C40F' },
  { id: 'purple', label: 'Roxo', color: '#9B59B6' },
  { id: 'orange', label: 'Laranja', color: '#E67E22' },
  { id: 'pink', label: 'Rosa', color: '#FF69B4' },
  { id: 'cyan', label: 'Ciano', color: '#00BCD4' },
];

// Cores para o preview inline
const skinTonesMap: Record<string, string> = { light: '#F5D0A9', medium: '#E0AC69', dark: '#8D5524' };
const hairColorsMap: Record<string, string> = { black: '#2C2C2C', brown: '#6B4226', blonde: '#F4D03F', red: '#C0392B', blue: '#3498DB', green: '#27AE60', purple: '#8E44AD', pink: '#E91E63' };
const shirtColorsMap: Record<string, string> = { red: '#E74C3C', blue: '#3498DB', green: '#2ECC71', yellow: '#F1C40F', purple: '#9B59B6', orange: '#E67E22', pink: '#FF69B4', cyan: '#00BCD4' };

export default function CharacterPage() {
  const navigate = useNavigate();
  const [selectedCharacter, setSelectedCharacter] = useState(baseCharacters[0].id);
  const [selectedSkin, setSelectedSkin] = useState('light');
  const [selectedHair, setSelectedHair] = useState('brown');
  const [selectedShirt, setSelectedShirt] = useState('blue');
  const [childName, setChildName] = useState('');

  const character = baseCharacters.find(c => c.id === selectedCharacter);
  const skin = skinTonesMap[selectedSkin] || '#F5D0A9';
  const hair = hairColorsMap[selectedHair] || '#6B4226';
  const shirt = shirtColorsMap[selectedShirt] || '#3498DB';
  const isGirl = character?.gender === 'girl';

  const handleSave = () => {
    if (!childName.trim()) {
      toast.error('Escreve o teu nome primeiro!');
      return;
    }
    const avatarData = {
      name: childName,
      baseCharacter: selectedCharacter,
      gender: character?.gender,
      skinTone: selectedSkin,
      hairColor: selectedHair,
      shirtColor: selectedShirt,
    };
    localStorage.setItem('childAvatar', JSON.stringify(avatarData));
    toast.success('Avatar criado com sucesso!');
    navigate('/child');
  };

  return (
    <div className="min-h-screen bg-bg p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-600 px-4 py-2 rounded-full font-comic font-bold text-sm mb-4">
            <Sparkles size={16} /> Cria o teu Amigo Cartoon
          </div>
          <h1 className="font-comic font-bold text-3xl md:text-4xl text-text mb-2">Personaliza o teu Avatar</h1>
          <p className="text-text-light font-comic">Escolhe como queres que o teu amigo apareça na história!</p>
        </motion.div>

        {/* Preview do Avatar */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-kid p-6 mb-6 text-center">
          <div className="w-40 h-40 mx-auto mb-4 bg-gradient-to-br from-sky-50 to-mint-50 rounded-full p-3 shadow-inner">
            <div className="w-full h-full rounded-full overflow-hidden bg-white">
              <svg viewBox="0 0 200 240" className="w-full h-full">
                <defs>
                  <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.2"/>
                  </filter>
                </defs>
                <g>
                  <ellipse cx="100" cy="200" rx="55" ry="35" fill={shirt} filter="url(#shadow)"/>
                  <ellipse cx="100" cy="185" rx="45" ry="25" fill={shirt} opacity="0.9"/>
                  <rect x="88" y="145" width="24" height="25" rx="5" fill={skin}/>
                  <ellipse cx="100" cy="100" rx="48" ry="52" fill={skin} filter="url(#shadow)"/>
                  <ellipse cx="52" cy="100" rx="8" ry="12" fill={skin}/>
                  <ellipse cx="148" cy="100" rx="8" ry="12" fill={skin}/>
                  {!isGirl ? (
                    <path d="M52 85 Q50 55 75 45 Q100 35 125 45 Q150 55 148 85 Q145 70 130 60 Q100 50 70 60 Q55 70 52 85Z" fill={hair}/>
                  ) : (
                    <>
                      <path d="M48 90 Q45 40 75 30 Q100 20 125 30 Q155 40 152 90 Q150 70 130 55 Q100 45 70 55 Q50 70 48 90Z" fill={hair}/>
                      <path d="M55 65 Q75 55 100 60 Q125 55 145 65 Q140 80 120 75 Q100 80 80 75 Q60 80 55 65Z" fill={hair}/>
                      <ellipse cx="45" cy="110" rx="12" ry="25" fill={hair}/>
                      <ellipse cx="155" cy="110" rx="12" ry="25" fill={hair}/>
                      <circle cx="45" cy="130" r="6" fill="#FF69B4"/>
                      <circle cx="155" cy="130" r="6" fill="#FF69B4"/>
                    </>
                  )}
                  <ellipse cx="78" cy="95" rx="10" ry="12" fill="white"/>
                  <circle cx="78" cy="95" r="7" fill="#4A3B2A"/>
                  <circle cx="78" cy="95" r="4" fill="#2C1810"/>
                  <circle cx="80" cy="92" r="2.5" fill="white"/>
                  <ellipse cx="122" cy="95" rx="10" ry="12" fill="white"/>
                  <circle cx="122" cy="95" r="7" fill="#4A3B2A"/>
                  <circle cx="122" cy="95" r="4" fill="#2C1810"/>
                  <circle cx="124" cy="92" r="2.5" fill="white"/>
                  <path d="M68 80 Q78 75 88 80" stroke={hair} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  <path d="M112 80 Q122 75 132 80" stroke={hair} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  <path d="M96 108 Q100 112 104 108" stroke="#D4A574" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  <path d="M85 120 Q100 132 115 120" stroke="#C0392B" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  <path d="M90 128 Q100 132 110 128" fill="#E74C3C" opacity="0.5"/>
                  <ellipse cx="65" cy="112" rx="8" ry="5" fill="#FFB6C1" opacity="0.5"/>
                  <ellipse cx="135" cy="112" rx="8" ry="5" fill="#FFB6C1" opacity="0.5"/>
                </g>
              </svg>
            </div>
          </div>
          <h2 className="font-comic font-bold text-xl text-text">Sou o/a {childName || '...'}!</h2>
          <p className="text-text-light font-comic text-sm mt-1">
            {isGirl ? '👧 Menina' : '👦 Menino'} · {skinTones.find(s => s.id === selectedSkin)?.label} · {hairColors.find(h => h.id === selectedHair)?.label}
          </p>
        </motion.div>

        {/* Nome */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-kid p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <User size={18} className="text-sky-500"/>
            <span className="font-comic font-bold text-text">O teu nome</span>
          </div>
          <input type="text" value={childName} onChange={(e) => setChildName(e.target.value)}
            placeholder="Escreve o teu nome..."
            className="w-full px-4 py-3 rounded-xl bg-sky-50 border-2 border-sky-100 font-comic text-lg focus:outline-none focus:border-sky-400 transition-colors"
            maxLength={20}/>
        </motion.div>

        {/* Personagem base */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-kid p-4 mb-4">
          <h3 className="font-comic font-bold text-text mb-3 flex items-center gap-2">
            <User size={18} className="text-sky-500"/> Escolhe o teu amigo
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {baseCharacters.map((char, i) => (
              <CharacterAvatar key={char.id} name={char.name} gender={char.gender}
                skinTone={selectedSkin} hairColor={selectedHair} shirtColor={selectedShirt}
                isSelected={selectedCharacter === char.id}
                onClick={() => setSelectedCharacter(char.id)} index={i}/>
            ))}
          </div>
        </motion.div>

        {/* Cor da Pele */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-kid p-4 mb-4">
          <h3 className="font-comic font-bold text-text mb-3 flex items-center gap-2">
            <Palette size={18} className="text-sky-500"/> Cor da Pele
          </h3>
          <div className="flex flex-wrap gap-3">
            {skinTones.map((tone) => (
              <motion.button key={tone.id} onClick={() => setSelectedSkin(tone.id)} whileTap={{ scale: 0.9 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                  selectedSkin === tone.id ? 'bg-sky-50 ring-2 ring-sky-400 shadow-kid' : 'bg-gray-50 hover:bg-gray-100'
                }`}>
                <div className="w-6 h-6 rounded-full border-2 border-white shadow" style={{ backgroundColor: tone.color }}/>
                <span className="font-comic font-bold text-sm text-text">{tone.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Cor do Cabelo */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-kid p-4 mb-4">
          <h3 className="font-comic font-bold text-text mb-3 flex items-center gap-2">
            <Palette size={18} className="text-sky-500"/> Cor do Cabelo
          </h3>
          <div className="flex flex-wrap gap-3">
            {hairColors.map((color) => (
              <motion.button key={color.id} onClick={() => setSelectedHair(color.id)} whileTap={{ scale: 0.9 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                  selectedHair === color.id ? 'bg-sky-50 ring-2 ring-sky-400 shadow-kid' : 'bg-gray-50 hover:bg-gray-100'
                }`}>
                <div className="w-6 h-6 rounded-full border-2 border-white shadow" style={{ backgroundColor: color.color }}/>
                <span className="font-comic font-bold text-sm text-text">{color.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Cor da Camisola */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-kid p-4 mb-6">
          <h3 className="font-comic font-bold text-text mb-3 flex items-center gap-2">
            <Palette size={18} className="text-sky-500"/> Cor da Camisola
          </h3>
          <div className="flex flex-wrap gap-3">
            {shirtColors.map((color) => (
              <motion.button key={color.id} onClick={() => setSelectedShirt(color.id)} whileTap={{ scale: 0.9 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                  selectedShirt === color.id ? 'bg-sky-50 ring-2 ring-sky-400 shadow-kid' : 'bg-gray-50 hover:bg-gray-100'
                }`}>
                <div className="w-6 h-6 rounded-full border-2 border-white shadow" style={{ backgroundColor: color.color }}/>
                <span className="font-comic font-bold text-sm text-text">{color.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.button onClick={handleSave} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}
          className="w-full py-4 bg-gradient-to-r from-sky-400 to-mint-400 text-white rounded-2xl font-comic font-bold text-lg shadow-kid flex items-center justify-center gap-2">
          <Sparkles size={20} /> Criar o meu Avatar <ArrowRight size={20} />
        </motion.button>
      </div>
    </div>
  );
}
