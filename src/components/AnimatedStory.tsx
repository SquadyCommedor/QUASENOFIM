import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, ChevronLeft, Volume2, VolumeX, Play, Pause,
  Sparkles, Home, CheckCircle2, Heart, Mic,
} from 'lucide-react';
import { CartoonAvatarSVG } from './CharacterAvatar';

interface AvatarData {
  name: string;
  gender: 'boy' | 'girl';
  skinTone: string;
  hairColor: string;
  shirtColor: string;
}

export interface StoryScene {
  id: number;
  title: string;
  narration: string;
  narrationBoy?: string;
  narrationGirl?: string;
  bgColor: string;
  bgGradient: string;
  sceneType: string;
  elements: string[];
  soundDescription: string;
  feeling: string;
  tip: string;
  duration: number;
  soundEffect?: string;
}

export const storyScenes: StoryScene[] = [
  {
    id: 1, title: 'O Dia do Cabeleireiro',
    narration: 'Hoje e um dia especial! Vou ao cabeleireiro cortar o cabelo. Vou vestir a minha roupa confortavel e levar o meu brinquedo favorito.',
    narrationBoy: 'Hoje e um dia especial! O {{name}} vai ao cabeleireiro cortar o cabelo. Ele vai vestir a roupa confortavel e levar o brinquedo favorito.',
    narrationGirl: 'Hoje e um dia especial! A {{name}} vai ao cabeleireiro cortar o cabelo. Ela vai vestir a roupa confortavel e levar o brinquedo favorito.',
    bgColor: '#E8F4F8', bgGradient: 'from-sky-100 via-white to-mint-50',
    sceneType: 'bedroom', elements: ['bed', 'window', 'toy'],
    soundDescription: 'Silencio em casa, preparacao calma', feeling: 'Calmo e preparado',
    tip: 'Escolhe roupa que nao aperte nem coce', duration: 8, soundEffect: 'home',
  },
  {
    id: 2, title: 'A Viagem',
    narration: 'Estamos a ir de carro! Olho pela janela e vejo arvores, casas e carros. Aperto a mao do meu pai ou da minha mae se precisar.',
    narrationBoy: 'O {{name}} esta a ir de carro! Ele olha pela janela e ve arvores, casas e carros. Aperta a mao do pai se precisar.',
    narrationGirl: 'A {{name}} esta a ir de carro! Ela olha pela janela e ve arvores, casas e carros. Aperta a mao da mae se precisar.',
    bgColor: '#D4E6F1', bgGradient: 'from-blue-100 via-sky-50 to-white',
    sceneType: 'car', elements: ['road', 'trees', 'clouds'],
    soundDescription: 'Som suave do carro, musica calma', feeling: 'Curioso e seguro',
    tip: 'Musica suave ajuda a relaxar', duration: 8, soundEffect: 'car',
  },
  {
    id: 3, title: 'Chegar ao Salao',
    narration: 'Chegamos! O salao tem luzes brilhantes e espelhos grandes. Respiro fundo: um... dois... tres... Estou bem!',
    narrationBoy: 'O {{name}} chegou! O salao tem luzes brilhantes e espelhos grandes. Ele respira fundo: um... dois... tres... Esta bem!',
    narrationGirl: 'A {{name}} chegou! O salao tem luzes brilhantes e espelhos grandes. Ela respira fundo: um... dois... tres... Esta bem!',
    bgColor: '#F5EEF8', bgGradient: 'from-purple-50 via-white to-pink-50',
    sceneType: 'salon', elements: ['mirror', 'chair', 'lights'],
    soundDescription: 'Secadores ao longe, conversas suaves', feeling: 'Um pouco nervoso mas seguro',
    tip: 'Respirar fundo acalma o corpo', duration: 10, soundEffect: 'salon',
  },
  {
    id: 4, title: 'A Cadeira Magica',
    narration: 'A cadeira sobe e desce como um elevador! E divertido! Seguro nos bracos da cadeira. Up! Down! Up! Down!',
    narrationBoy: 'A cadeira sobe e desce como um elevador! O {{name}} acha divertido! Segura nos bracos da cadeira. Up! Down!',
    narrationGirl: 'A cadeira sobe e desce como um elevador! A {{name}} acha divertido! Segura nos bracos da cadeira. Up! Down!',
    bgColor: '#E8F8F5', bgGradient: 'from-mint-50 via-white to-sky-50',
    sceneType: 'chair', elements: ['chair', 'stars'],
    soundDescription: 'Som mecanico suave da cadeira', feeling: 'Surpreso e divertido',
    tip: 'Pede ajuda se tiveres medo de altura', duration: 10, soundEffect: 'hydraulic',
  },
  {
    id: 5, title: 'A Capa de Super-Heroi',
    narration: 'O cabeleireiro poe-me uma capa! E como uma capa de super-heroi. Protege a minha roupa. E macia e quentinha!',
    narrationBoy: 'O cabeleireiro poe ao {{name}} uma capa! E como uma capa de super-heroi. Protege a roupa dele. E macia e quentinha!',
    narrationGirl: 'O cabeleireiro poe a {{name}} uma capa! E como uma capa de super-heroi. Protege a roupa dela. E macia e quentinha!',
    bgColor: '#FEF9E7', bgGradient: 'from-yellow-50 via-white to-orange-50',
    sceneType: 'cape', elements: ['cape', 'sparkles'],
    soundDescription: 'Tecido a mexer, som suave', feeling: 'Confortavel e protegido',
    tip: 'Diz se o tecido cocar ou incomodar', duration: 8, soundEffect: 'fabric',
  },
  {
    id: 6, title: 'Lavar o Cabelo',
    narration: 'Agua morna na cabeca! O cabeleireiro e muito gentil. Fecho os olhos e imagino que estou na praia. Agua fresca e relaxante!',
    narrationBoy: 'Agua morna na cabeca do {{name}}! O cabeleireiro e muito gentil. Ele fecha os olhos e imagina que esta na praia.',
    narrationGirl: 'Agua morna na cabeca da {{name}}! O cabeleireiro e muito gentil. Ela fecha os olhos e imagina que esta na praia.',
    bgColor: '#D6EAF8', bgGradient: 'from-blue-50 via-cyan-50 to-white',
    sceneType: 'wash', elements: ['water', 'bubbles', 'towel'],
    soundDescription: 'Agua a correr, som relaxante', feeling: 'Relaxado e fresco',
    tip: 'Pede uma toalha para a cara se precisares', duration: 10, soundEffect: 'water',
  },
  {
    id: 7, title: 'Snip Snip!',
    narration: 'O cabeleireiro corta o cabelo com tesouras especiais. Faz "snip snip"! O som e curto e rapido. Nao doi nada!',
    narrationBoy: 'O cabeleireiro corta o cabelo do {{name}} com tesouras especiais. Faz "snip snip"! O som e curto e rapido.',
    narrationGirl: 'O cabeleireiro corta o cabelo da {{name}} com tesouras especiais. Faz "snip snip"! O som e curto e rapido.',
    bgColor: '#FADBD8', bgGradient: 'from-red-50 via-white to-pink-50',
    sceneType: 'scissors', elements: ['scissors', 'hair-falling'],
    soundDescription: 'Tesoura a cortar: snip snip', feeling: 'Corajoso e forte',
    tip: 'Podes pedir uma pausa a qualquer momento!', duration: 10, soundEffect: 'scissors',
  },
  {
    id: 8, title: 'O Secador',
    narration: 'O secador sopra ar quente no cabelo. E como vento no verao! O som e um pouco alto, mas passa rapido. Quase acabamos!',
    narrationBoy: 'O secador sopra ar quente no cabelo do {{name}}. E como vento no verao! O som e um pouco alto, mas passa rapido.',
    narrationGirl: 'O secador sopra ar quente no cabelo da {{name}}. E como vento no verao! O som e um pouco alto, mas passa rapido.',
    bgColor: '#FDEBD0', bgGradient: 'from-orange-50 via-yellow-50 to-white',
    sceneType: 'dryer', elements: ['dryer', 'wind-lines'],
    soundDescription: 'Secador: som continuo suave', feeling: 'Quase la! Estou orgulhoso!',
    tip: 'Tapo os ouvidos se o som for muito alto', duration: 8, soundEffect: 'dryer',
  },
  {
    id: 9, title: 'O Resultado!',
    narration: 'Uau! Fiquei tao giro! Olho no espelho e dou um grande sorriso. Consegui! Sou um campeao!',
    narrationBoy: 'Uau! O {{name}} ficou tao giro! Ele olha no espelho e da um grande sorriso. Conseguiu! E um campeao!',
    narrationGirl: 'Uau! A {{name}} ficou tao gira! Ela olha no espelho e da um grande sorriso. Conseguiu! E uma campea!',
    bgColor: '#E8F8F5', bgGradient: 'from-mint-50 via-sky-50 to-yellow-50',
    sceneType: 'mirror', elements: ['mirror', 'stars', 'confetti'],
    soundDescription: 'Aplausos! Parabens!', feeling: 'Feliz, orgulhoso e confiante!',
    tip: 'Pede aos teus pais para tirarem uma foto!', duration: 8, soundEffect: 'applause',
  },
];

// Sons com Web Audio API
function playSoundEffect(effect: string) {
  try {
    const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const audioCtx = new AudioCtx();
    const now = audioCtx.currentTime;
    const sounds: Record<string, () => void> = {
      'home': () => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.frequency.value = 200; osc.type = 'sine';
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 2);
        osc.start(); osc.stop(now + 2);
      },
      'car': () => {
        const bufferSize = audioCtx.sampleRate * 2;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.05;
        const source = audioCtx.createBufferSource();
        source.buffer = buffer;
        const gain = audioCtx.createGain(); gain.gain.value = 0.1;
        source.connect(gain); gain.connect(audioCtx.destination);
        source.start();
      },
      'scissors': () => {
        for (let i = 0; i < 3; i++) {
          setTimeout(() => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.connect(g); g.connect(audioCtx.destination);
            o.frequency.setValueAtTime(800, audioCtx.currentTime);
            o.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.05);
            g.gain.setValueAtTime(0.1, audioCtx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
            o.start(); o.stop(audioCtx.currentTime + 0.1);
          }, i * 200);
        }
      },
      'water': () => {
        const bufferSize = audioCtx.sampleRate * 2;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.08;
        const source = audioCtx.createBufferSource();
        source.buffer = buffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass'; filter.frequency.value = 1000;
        const gain = audioCtx.createGain(); gain.gain.value = 0.15;
        source.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
        source.start();
      },
      'dryer': () => {
        const bufferSize = audioCtx.sampleRate * 3;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.1;
        const source = audioCtx.createBufferSource();
        source.buffer = buffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass'; filter.frequency.value = 400; filter.Q.value = 0.5;
        const gain = audioCtx.createGain(); gain.gain.value = 0.12;
        source.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
        source.start();
      },
      'applause': () => {
        for (let i = 0; i < 15; i++) {
          setTimeout(() => {
            const bs = audioCtx.sampleRate * 0.1;
            const buf = audioCtx.createBuffer(1, bs, audioCtx.sampleRate);
            const d = buf.getChannelData(0);
            for (let j = 0; j < bs; j++) d[j] = (Math.random() * 2 - 1) * 0.15;
            const src = audioCtx.createBufferSource();
            src.buffer = buf;
            const g = audioCtx.createGain(); g.gain.value = 0.2;
            src.connect(g); g.connect(audioCtx.destination);
            src.start();
          }, i * 80 + Math.random() * 100);
        }
      },
      'hydraulic': () => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(100, now);
        osc.frequency.linearRampToValueAtTime(80, now + 0.5);
        osc.frequency.linearRampToValueAtTime(100, now + 1);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        osc.start(); osc.stop(now + 1.2);
      },
      'fabric': () => {
        const bufferSize = audioCtx.sampleRate * 1.5;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.04;
        const source = audioCtx.createBufferSource();
        source.buffer = buffer;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'highpass'; filter.frequency.value = 2000;
        const gain = audioCtx.createGain(); gain.gain.value = 0.1;
        source.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
        source.start();
      },
      'salon': () => {
        const bufferSize = audioCtx.sampleRate * 2;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.03;
        const source = audioCtx.createBufferSource();
        source.buffer = buffer;
        const gain = audioCtx.createGain(); gain.gain.value = 0.08;
        source.connect(gain); gain.connect(audioCtx.destination);
        source.start();
      },
    };
    if (sounds[effect]) sounds[effect]();
  } catch (e) { console.log('Audio not available'); }
}

// Componente de cenario animado com o avatar da crianca
function AnimatedScene({ scene, avatar }: { scene: StoryScene; avatar: AvatarData | null }) {
  if (!avatar) return null;

  const renderSceneElements = () => {
    switch (scene.sceneType) {
      case 'bedroom':
        return (
          <>
            <motion.rect x="20" y="20" width="120" height="100" rx="10" fill="#87CEEB" stroke="#5DADE2" strokeWidth="3"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}/>
            <motion.rect x="75" y="20" width="10" height="100" fill="#5DADE2" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.4 }}/>
            <motion.rect x="20" y="65" width="120" height="10" fill="#5DADE2" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4 }}/>
            <motion.circle cx="60" cy="55" r="15" fill="#FFD700" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: 'spring' }}/>
            <motion.rect x="280" y="120" width="140" height="80" rx="10" fill="#E8DAEF" stroke="#9B59B6" strokeWidth="2"
              initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}/>
            <motion.rect x="280" y="110" width="140" height="25" rx="5" fill="#D5A6E6" initial={{ y: 20 }} animate={{ y: 0 }} transition={{ delay: 0.5 }}/>
            <motion.circle cx="320" cy="180" r="12" fill="#E74C3C" initial={{ scale: 0 }} animate={{ scale: [1, 1.2, 1] }} transition={{ delay: 0.8, duration: 2, repeat: Infinity }}/>
          </>
        );
      case 'car':
        return (
          <>
            <motion.rect x="0" y="160" width="450" height="40" fill="#95A5A6" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.5 }}/>
            <motion.rect x="0" y="175" width="450" height="5" fill="#F1C40F" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}/>
            <motion.g initial={{ x: -50 }} animate={{ x: 0 }} transition={{ delay: 0.2 }}>
              <rect x="30" y="100" width="15" height="60" fill="#6B4226"/>
              <circle cx="37" cy="95" r="25" fill="#27AE60"/>
            </motion.g>
            <motion.g initial={{ x: 50 }} animate={{ x: 0 }} transition={{ delay: 0.3 }}>
              <rect x="380" y="110" width="12" height="50" fill="#6B4226"/>
              <circle cx="386" cy="105" r="20" fill="#2ECC71"/>
            </motion.g>
            <motion.g animate={{ x: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
              <ellipse cx="100" cy="40" rx="25" ry="12" fill="white" opacity="0.8"/>
              <ellipse cx="120" cy="35" rx="20" ry="10" fill="white" opacity="0.8"/>
              <ellipse cx="80" cy="38" rx="18" ry="9" fill="white" opacity="0.8"/>
            </motion.g>
            <motion.g animate={{ x: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity }}>
              <ellipse cx="350" cy="50" rx="22" ry="11" fill="white" opacity="0.7"/>
              <ellipse cx="370" cy="45" rx="18" ry="9" fill="white" opacity="0.7"/>
            </motion.g>
          </>
        );
      case 'salon':
        return (
          <>
            <motion.rect x="150" y="20" width="150" height="120" rx="15" fill="#D6EAF8" stroke="#5DADE2" strokeWidth="4"
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}/>
            <motion.rect x="160" y="30" width="130" height="100" rx="10" fill="#EBF5FB" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 0.5 }}/>
            <motion.circle cx="100" cy="30" r="8" fill="#FFD700" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }}/>
            <motion.circle cx="350" cy="30" r="8" fill="#FFD700" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}/>
            <motion.circle cx="225" cy="15" r="6" fill="#FFD700" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.25 }}/>
            <motion.rect x="30" y="100" width="60" height="80" rx="8" fill="#AEB6BF" initial={{ y: 20 }} animate={{ y: 0 }} transition={{ delay: 0.4 }}/>
            <motion.rect x="35" y="90" width="50" height="20" rx="5" fill="#85929E" initial={{ y: 20 }} animate={{ y: 0 }} transition={{ delay: 0.5 }}/>
          </>
        );
      case 'chair':
        return (
          <>
            <motion.rect x="175" y="80" width="100" height="120" rx="15" fill="#5D6D7E" stroke="#34495E" strokeWidth="3"
              initial={{ y: 100 }} animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}/>
            <motion.rect x="185" y="70" width="80" height="25" rx="8" fill="#85929E" initial={{ y: 100 }} animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}/>
            <motion.ellipse cx="225" cy="210" rx="50" ry="15" fill="#34495E" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}/>
            <motion.text x="80" y="60" fontSize="30" animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>✨</motion.text>
            <motion.text x="350" y="80" fontSize="25" animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.3, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>⭐</motion.text>
            <motion.text x="60" y="150" fontSize="20" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }}>✨</motion.text>
          </>
        );
      case 'cape':
        return (
          <>
            <motion.path d="M160 100 Q225 80 290 100 L280 180 Q225 200 170 180 Z" fill="#E74C3C" stroke="#C0392B" strokeWidth="2"
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }}/>
            <motion.path d="M170 110 Q225 95 280 110" fill="none" stroke="#C0392B" strokeWidth="2" strokeDasharray="5,5"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1 }}/>
            <motion.circle cx="100" cy="60" r="4" fill="#FFD700" animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1, repeat: Infinity }}/>
            <motion.circle cx="350" cy="90" r="3" fill="#FFD700" animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}/>
            <motion.circle cx="80" cy="140" r="3" fill="#FFD700" animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.6 }}/>
            <motion.circle cx="380" cy="150" r="4" fill="#FFD700" animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1.1, repeat: Infinity, delay: 0.2 }}/>
          </>
        );
      case 'wash':
        return (
          <>
            <motion.rect x="0" y="160" width="450" height="40" fill="#85C1E9" opacity="0.3"
              animate={{ opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 2, repeat: Infinity }}/>
            <motion.circle cx="80" cy="140" r="10" fill="white" opacity="0.6" stroke="#5DADE2" strokeWidth="1"
              animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }} transition={{ duration: 3, repeat: Infinity }}/>
            <motion.circle cx="120" cy="160" r="8" fill="white" opacity="0.5" stroke="#5DADE2" strokeWidth="1"
              animate={{ y: [0, -12, 0], scale: [1, 1.15, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}/>
            <motion.circle cx="350" cy="145" r="12" fill="white" opacity="0.6" stroke="#5DADE2" strokeWidth="1"
              animate={{ y: [0, -18, 0], scale: [1, 1.1, 1] }} transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}/>
            <motion.circle cx="380" cy="170" r="7" fill="white" opacity="0.5" stroke="#5DADE2" strokeWidth="1"
              animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}/>
            <motion.circle cx="50" cy="170" r="6" fill="white" opacity="0.4" stroke="#5DADE2" strokeWidth="1"
              animate={{ y: [0, -8, 0] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1.2 }}/>
            <motion.rect x="360" y="50" width="50" height="60" rx="5" fill="#FADBD8" stroke="#F5B7B1" strokeWidth="2"
              initial={{ x: 30 }} animate={{ x: 0 }} transition={{ delay: 0.4 }}/>
          </>
        );
      case 'scissors':
        return (
          <>
            <motion.g initial={{ rotate: -30, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ delay: 0.3 }}
              style={{ transformOrigin: '380px 80px' }}>
              <ellipse cx="380" cy="60" rx="8" ry="25" fill="#BDC3C7" stroke="#7F8C8D" strokeWidth="2" transform="rotate(-20 380 60)"/>
              <ellipse cx="380" cy="60" rx="8" ry="25" fill="#BDC3C7" stroke="#7F8C8D" strokeWidth="2" transform="rotate(20 380 60)"/>
              <circle cx="380" cy="60" r="5" fill="#7F8C8D"/>
            </motion.g>
            <motion.g animate={{ y: [0, 20, 40] }} transition={{ duration: 3, repeat: Infinity }}>
              <ellipse cx="100" cy="100" rx="3" ry="8" fill="#6B4226" opacity="0.6"/>
              <ellipse cx="110" cy="110" rx="2" ry="6" fill="#6B4226" opacity="0.5"/>
              <ellipse cx="95" cy="105" rx="2.5" ry="7" fill="#6B4226" opacity="0.4"/>
            </motion.g>
            <motion.g animate={{ y: [0, 15, 30] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}>
              <ellipse cx="340" cy="120" rx="3" ry="7" fill="#6B4226" opacity="0.5"/>
              <ellipse cx="350" cy="130" rx="2" ry="5" fill="#6B4226" opacity="0.4"/>
            </motion.g>
            <motion.text x="60" y="70" fontSize="20" animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>✨</motion.text>
            <motion.text x="400" y="130" fontSize="18" animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }} transition={{ duration: 1.8, repeat: Infinity, delay: 0.5 }}>✨</motion.text>
          </>
        );
      case 'dryer':
        return (
          <>
            <motion.g initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
              <ellipse cx="380" cy="100" rx="20" ry="35" fill="#E74C3C" stroke="#C0392B" strokeWidth="2" transform="rotate(-30 380 100)"/>
              <rect x="365" y="125" width="30" height="15" rx="5" fill="#C0392B" transform="rotate(-30 380 132)"/>
              <rect x="350" y="135" width="20" height="40" rx="5" fill="#34495E" transform="rotate(-30 360 155)"/>
            </motion.g>
            <motion.g animate={{ x: [-10, 10, -10] }} transition={{ duration: 1, repeat: Infinity }}>
              <path d="M320 80 Q300 85 280 80" stroke="#AED6F1" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6"/>
              <path d="M325 100 Q305 105 285 100" stroke="#AED6F1" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6"/>
              <path d="M320 120 Q300 125 280 120" stroke="#AED6F1" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6"/>
            </motion.g>
          </>
        );
      case 'mirror':
        return (
          <>
            <motion.rect x="150" y="15" width="150" height="140" rx="20" fill="#D6EAF8" stroke="#5DADE2" strokeWidth="4"
              initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}/>
            <motion.rect x="165" y="30" width="120" height="110" rx="15" fill="#EBF5FB" initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} transition={{ delay: 0.5 }}/>
            {[...Array(12)].map((_, i) => (
              <motion.circle key={i}
                cx={50 + (i * 30) % 350}
                cy={20 + (i * 17) % 100}
                r={3 + (i % 3)}
                fill={['#E74C3C', '#F1C40F', '#2ECC71', '#3498DB', '#9B59B6', '#FF69B4'][i % 6]}
                animate={{ y: [0, 200], opacity: [1, 0], rotate: [0, 360] }}
                transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.3 }}/>
            ))}
            <motion.text x="50" y="50" fontSize="25" animate={{ scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity }}>⭐</motion.text>
            <motion.text x="380" y="60" fontSize="20" animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>🌟</motion.text>
            <motion.text x="70" y="130" fontSize="22" animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1.8, repeat: Infinity }}>✨</motion.text>
            <motion.text x="370" y="140" fontSize="18" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2.2, repeat: Infinity }}>⭐</motion.text>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl" style={{ backgroundColor: scene.bgColor }}>
      <div className={`absolute inset-0 bg-gradient-to-br ${scene.bgGradient} opacity-50`}/>
      <svg viewBox="0 0 450 220" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        {renderSceneElements()}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div initial={{ scale: 0, y: 50 }} animate={{ scale: 1, y: 0 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 200 }} className="relative">
          <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="bg-white/30 backdrop-blur-sm rounded-3xl p-4 shadow-2xl">
            <CartoonAvatarSVG gender={avatar.gender} skinTone={avatar.skinTone}
              hairColor={avatar.hairColor} shirtColor={avatar.shirtColor} size={140}/>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-4 py-2 shadow-kid whitespace-nowrap">
            <p className="font-comic font-bold text-sm text-text">{avatar.name}!</p>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45"/>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

interface AnimatedStoryProps {
  onComplete: () => void;
  onExit: () => void;
}

export default function AnimatedStory({ onComplete, onExit }: AnimatedStoryProps) {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [progress, setProgress] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [avatar, setAvatar] = useState<AvatarData | null>(null);
  const [isNarrating, setIsNarrating] = useState(false);
  const narrationRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('childAvatar');
    if (saved) {
      try { setAvatar(JSON.parse(saved)); } catch { }
    }
  }, []);

  const scene = storyScenes[currentScene];
  const totalScenes = storyScenes.length;

  const getNarration = (scene: StoryScene) => {
    if (!avatar) return scene.narration;
    let text = scene.narration;
    if (avatar.gender === 'boy' && scene.narrationBoy) text = scene.narrationBoy;
    if (avatar.gender === 'girl' && scene.narrationGirl) text = scene.narrationGirl;
    return text.replace(/\{\{name\}\}/g, avatar.name);
  };

  const speakNarration = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-PT';
    utterance.rate = 0.85;
    utterance.pitch = 1.2;
    utterance.volume = 0.9;
    const voices = window.speechSynthesis.getVoices();
    const ptVoice = voices.find(v => v.lang.startsWith('pt'));
    if (ptVoice) utterance.voice = ptVoice;
    utterance.onstart = () => setIsNarrating(true);
    utterance.onend = () => setIsNarrating(false);
    utterance.onerror = () => setIsNarrating(false);
    narrationRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      window.speechSynthesis.cancel();
      setIsNarrating(false);
      return;
    }
    if (soundEnabled && scene.soundEffect) {
      setTimeout(() => playSoundEffect(scene.soundEffect!), 500);
    }
    if (soundEnabled) {
      const narrationText = getNarration(scene);
      setTimeout(() => speakNarration(narrationText), 800);
    }
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { handleNext(); return 0; }
        return p + (100 / (scene.duration * 10));
      });
    }, 100);
    return () => {
      clearInterval(interval);
      window.speechSynthesis.cancel();
    };
  }, [isPlaying, currentScene, scene, soundEnabled]);

  const handleNext = useCallback(() => {
    setProgress(0);
    window.speechSynthesis.cancel();
    setIsNarrating(false);
    if (currentScene < totalScenes - 1) {
      setCurrentScene(c => c + 1);
    } else {
      setIsPlaying(false);
      onComplete();
    }
  }, [currentScene, totalScenes, onComplete]);

  const handlePrev = () => {
    setProgress(0);
    window.speechSynthesis.cancel();
    setIsNarrating(false);
    if (currentScene > 0) setCurrentScene(c => c - 1);
  };

  const togglePlay = () => {
    if (isPlaying) { window.speechSynthesis.cancel(); setIsNarrating(false); }
    setIsPlaying(!isPlaying);
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    if (soundEnabled) { window.speechSynthesis.cancel(); setIsNarrating(false); }
  };

  const playNarration = () => {
    if (!soundEnabled) return;
    speakNarration(getNarration(scene));
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <div className="glass border-b-2 border-sky-100 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <motion.button onClick={() => { window.speechSynthesis.cancel(); onExit(); }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-2 text-text-light hover:text-sky-500 font-comic font-bold">
            <Home size={20} /> <span className="hidden sm:inline">Sair</span>
          </motion.button>
          <div className="flex items-center gap-3">
            <span className="font-comic font-bold text-sky-500">{currentScene + 1} / {totalScenes}</span>
            <div className="flex gap-1">
              {storyScenes.map((_, i) => (
                <div key={i} className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i === currentScene ? 'bg-sky-400' : i < currentScene ? 'bg-mint-400' : 'bg-sky-100'
                }`}/>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <motion.button onClick={toggleSound} whileTap={{ scale: 0.9 }}
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                soundEnabled ? 'bg-sky-100 text-sky-500' : 'bg-gray-100 text-gray-400'
              }`}>
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </motion.button>
            <motion.button onClick={togglePlay} whileTap={{ scale: 0.9 }}
              className={`w-10 h-10 rounded-full flex items-center justify-center ${
                isPlaying ? 'bg-coral-100 text-coral-400' : 'bg-sky-100 text-sky-400'
              }`}>
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </motion.button>
          </div>
        </div>
        <div className="max-w-4xl mx-auto mt-3">
          <div className="h-2 bg-sky-50 rounded-full overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-sky-400 to-mint-400 rounded-full"
              animate={{ width: `${progress}%` }} transition={{ duration: 0.1 }}/>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <AnimatePresence mode="wait">
            <motion.div key={scene.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-kid-lg overflow-hidden border-4 border-sky-100">
              <div className="relative aspect-[16/9] overflow-hidden">
                <AnimatedScene scene={scene} avatar={avatar}/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                {isNarrating && (
                  <motion.div className="absolute top-4 right-4 z-10"
                    initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    <div className="bg-sky-500 text-white rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-kid">
                      <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.5, repeat: Infinity }}>
                        <Mic size={14}/>
                      </motion.div>
                      <span className="font-comic font-bold text-xs">A contar...</span>
                    </div>
                  </motion.div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none">
                  <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
                    className="font-comic font-bold text-2xl md:text-3xl text-white mb-2 drop-shadow-lg">
                    {scene.title}
                  </motion.h2>
                  <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
                    className="flex items-center gap-2">
                    <Heart size={16} className="text-mint-400 fill-mint-400"/>
                    <span className="text-white/90 text-sm font-comic drop-shadow">{scene.feeling}</span>
                  </motion.div>
                </div>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6, type: 'spring' }}
                  className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-kid">
                  <Volume2 size={14} className="text-sky-400"/>
                  <span className="text-xs font-comic font-bold text-text">{scene.soundDescription}</span>
                </motion.div>
              </div>

              <div className="p-6">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                  className="bg-sky-50 rounded-2xl p-4 mb-4 border-2 border-sky-100">
                  <div className="flex items-start gap-3">
                    <div className="bg-sky-400 text-white rounded-full p-2 shrink-0">
                      <Mic size={18}/>
                    </div>
                    <div>
                      <p className="text-lg md:text-xl text-text font-comic leading-relaxed">
                        {getNarration(scene)}
                      </p>
                      <motion.button onClick={playNarration} whileTap={{ scale: 0.95 }}
                        className="mt-2 flex items-center gap-1.5 text-sky-500 hover:text-sky-600 font-comic font-bold text-sm">
                        <Play size={14}/> Ouvir outra vez
                      </motion.button>
                    </div>
                  </div>
                </motion.div>

                <motion.button onClick={() => setShowTip(!showTip)}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                  className="flex items-center gap-2 text-sky-400 hover:text-sky-500 font-comic font-bold text-sm mb-2">
                  <Sparkles size={16}/>
                  {showTip ? 'Esconder dica' : 'Ver dica especial'}
                </motion.button>
                <AnimatePresence>
                  {showTip && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="bg-peach-50 rounded-2xl p-4 border-2 border-peach-100">
                        <p className="text-sm text-text font-comic">
                          <strong className="text-peach-500">💡 Dica:</strong> {scene.tip}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-6">
            <motion.button onClick={handlePrev} disabled={currentScene === 0}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-white rounded-2xl font-comic font-bold text-text shadow-kid disabled:opacity-40 hover:bg-sky-50 transition-colors border-2 border-sky-100">
              <ChevronLeft size={20}/> Anterior
            </motion.button>
            <div className="hidden md:flex items-center gap-2">
              {storyScenes.map((s, i) => (
                <motion.button key={s.id}
                  onClick={() => { setCurrentScene(i); setProgress(0); window.speechSynthesis.cancel(); setIsNarrating(false); }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-comic font-bold text-sm transition-all ${
                    i === currentScene ? 'bg-sky-400 text-white shadow-kid' :
                    i < currentScene ? 'bg-mint-100 text-mint-500' : 'bg-sky-50 text-sky-200'
                  }`}>
                  {i < currentScene ? <CheckCircle2 size={18}/> : i + 1}
                </motion.button>
              ))}
            </div>
            <motion.button onClick={handleNext} whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-sky-400 text-white rounded-2xl font-comic font-bold shadow-kid hover:bg-sky-500 transition-colors">
              {currentScene === totalScenes - 1 ? 'Acabou!' : 'Proximo'} <ChevronRight size={20}/>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
