import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface CharacterAvatarProps {
  name: string;
  gender: 'boy' | 'girl';
  skinTone: string;
  hairColor: string;
  shirtColor: string;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}

const skinTones: Record<string, string> = {
  light: '#F5D0A9',
  medium: '#E0AC69',
  dark: '#8D5524',
};

const hairColors: Record<string, string> = {
  black: '#2C2C2C', brown: '#6B4226', blonde: '#F4D03F', red: '#C0392B',
  blue: '#3498DB', green: '#27AE60', purple: '#8E44AD', pink: '#E91E63',
};

const shirtColors: Record<string, string> = {
  red: '#E74C3C', blue: '#3498DB', green: '#2ECC71', yellow: '#F1C40F',
  purple: '#9B59B6', orange: '#E67E22', pink: '#FF69B4', cyan: '#00BCD4',
};

export function CartoonAvatarSVG({ gender, skinTone, hairColor, shirtColor, size = 200 }: {
  gender: 'boy' | 'girl'; skinTone: string; hairColor: string; shirtColor: string; size?: number;
}) {
  const skin = skinTones[skinTone] || '#F5D0A9';
  const hair = hairColors[hairColor] || '#6B4226';
  const shirt = shirtColors[shirtColor] || '#3498DB';
  const isGirl = gender === 'girl';

  return (
    <svg viewBox="0 0 200 240" width={size} height={size * 1.2} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="av-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.2"/>
        </filter>
        <radialGradient id="skin-grad" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor={skin} stopOpacity="1"/>
          <stop offset="100%" stopColor={skin} stopOpacity="0.9"/>
        </radialGradient>
      </defs>

      <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
        {/* Corpo */}
        <ellipse cx="100" cy="200" rx="55" ry="35" fill={shirt} filter="url(#av-shadow)"/>
        <ellipse cx="100" cy="185" rx="45" ry="25" fill={shirt} opacity="0.9"/>
        <rect x="88" y="145" width="24" height="25" rx="5" fill={skin}/>

        {/* Cabeca */}
        <motion.ellipse cx="100" cy="100" rx="48" ry="52" fill="url(#skin-grad)" filter="url(#av-shadow)"
          animate={{ rotate: [-1, 1, -1] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}/>

        {/* Orelhas */}
        <ellipse cx="52" cy="100" rx="8" ry="12" fill={skin}/>
        <ellipse cx="148" cy="100" rx="8" ry="12" fill={skin}/>

        {/* CABELO MENINO - curto e despenteado estilo cartoon */}
        {!isGirl && (
          <>
            <path d="M52 85 Q48 50 75 42 Q100 32 125 42 Q152 50 148 85 Q145 65 130 55 Q100 45 70 55 Q55 65 52 85Z" fill={hair}/>
            <path d="M55 75 Q65 55 85 50 Q100 48 115 50 Q135 55 145 75" fill={hair} opacity="0.4"/>
            {/* Fio de cabelo a cair */}
            <path d="M90 48 Q95 38 100 48" stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round"/>
          </>
        )}

        {/* CABELO MENINA - CORRIGIDO com trancas laterais e topo redondo */}
        {isGirl && (
          <>
            {/* Topo do cabelo - formato redondo bonito */}
            <path d="M45 90 Q42 35 75 25 Q100 18 125 25 Q158 35 155 90 Q152 70 130 55 Q100 42 70 55 Q48 70 45 90Z" fill={hair}/>

            {/* Franja */}
            <path d="M52 60 Q72 50 100 55 Q128 50 148 60 Q142 78 120 72 Q100 78 80 72 Q58 78 52 60Z" fill={hair}/>

            {/* Tranca esquerda - mais abaixo e curvada para fora */}
            <ellipse cx="38" cy="115" rx="10" ry="28" fill={hair}/>
            <ellipse cx="38" cy="130" rx="8" ry="6" fill={hair} opacity="0.7"/>
            <ellipse cx="38" cy="145" rx="7" ry="5" fill={hair} opacity="0.5"/>

            {/* Tranca direita */}
            <ellipse cx="162" cy="115" rx="10" ry="28" fill={hair}/>
            <ellipse cx="162" cy="130" rx="8" ry="6" fill={hair} opacity="0.7"/>
            <ellipse cx="162" cy="145" rx="7" ry="5" fill={hair} opacity="0.5"/>

            {/* Lacos nas trancas */}
            <circle cx="38" cy="148" r="7" fill="#FF69B4"/>
            <circle cx="162" cy="148" r="7" fill="#FF69B4"/>
            <circle cx="35" cy="145" r="3" fill="#FFB6C1"/>
            <circle cx="165" cy="145" r="3" fill="#FFB6C1"/>
          </>
        )}

        {/* Olhos com piscar */}
        <motion.g animate={{ scaleY: [1, 0.1, 1] }} transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}>
          <ellipse cx="78" cy="95" rx="10" ry="12" fill="white"/>
          <circle cx="78" cy="95" r="7" fill="#4A3B2A"/>
          <circle cx="78" cy="95" r="4" fill="#2C1810"/>
          <circle cx="80" cy="92" r="2.5" fill="white"/>
          <ellipse cx="122" cy="95" rx="10" ry="12" fill="white"/>
          <circle cx="122" cy="95" r="7" fill="#4A3B2A"/>
          <circle cx="122" cy="95" r="4" fill="#2C1810"/>
          <circle cx="124" cy="92" r="2.5" fill="white"/>
        </motion.g>

        {/* Sobrancelhas */}
        <path d="M68 78 Q78 73 88 78" stroke={hair} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M112 78 Q122 73 132 78" stroke={hair} strokeWidth="2.5" fill="none" strokeLinecap="round"/>

        {/* Nariz */}
        <path d="M96 108 Q100 112 104 108" stroke="#D4A574" strokeWidth="2" fill="none" strokeLinecap="round"/>

        {/* Boca - sorriso com animacao suave de escala */}
        <motion.g animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ originX: '100px', originY: '125px' }}>
          <path d="M85 120 Q100 134 115 120" stroke="#C0392B" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M90 128 Q100 134 110 128" fill="#E74C3C" opacity="0.5"/>
        </motion.g>

        {/* Bochechas */}
        <ellipse cx="65" cy="112" rx="8" ry="5" fill="#FFB6C1" opacity="0.5"/>
        <ellipse cx="135" cy="112" rx="8" ry="5" fill="#FFB6C1" opacity="0.5"/>

        {/* Detalhes camisola */}
        <circle cx="85" cy="185" r="4" fill="white" opacity="0.3"/>
        <circle cx="115" cy="185" r="4" fill="white" opacity="0.3"/>
      </motion.g>

      {/* Brilhos decorativos */}
      <motion.circle cx="165" cy="35" r="6" fill="#FFD700" opacity="0.5"
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 2, repeat: Infinity }}/>
      <motion.circle cx="35" cy="45" r="4" fill="#FFD700" opacity="0.4"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}/>
    </svg>
  );
}

export default function CharacterAvatar({ name, gender, skinTone, hairColor, shirtColor, isSelected, onClick, index }: CharacterAvatarProps) {
  return (
    <motion.button onClick={onClick}
      className={`relative flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${
        isSelected ? 'bg-white shadow-xl ring-4 ring-sky-300' : 'bg-white/50 hover:bg-white hover:shadow-lg'
      }`}
      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.08 }} whileHover={{ y: -4 }} whileTap={{ scale: 0.95 }}>
      <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-sky-100 to-mint-100 p-2 shadow-inner">
        <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
          <CartoonAvatarSVG gender={gender} skinTone={skinTone} hairColor={hairColor} shirtColor={shirtColor} size={90}/>
        </div>
        {isSelected && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-7 h-7 bg-sky-500 rounded-full flex items-center justify-center shadow-lg">
            <Check size={14} className="text-white" />
          </motion.div>
        )}
      </div>
      <span className={`font-comic font-bold text-sm ${isSelected ? 'text-sky-600' : 'text-text'}`}>{name}</span>
      <span className="text-xs text-gray-400 font-comic">{gender === 'boy' ? '👦 Menino' : '👧 Menina'}</span>
    </motion.button>
  );
}
