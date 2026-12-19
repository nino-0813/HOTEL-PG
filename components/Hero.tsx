import React from 'react';
import { motion } from 'framer-motion';
import { HERO_IMAGE } from '../constants';

const HERO_DESKTOP_VIDEO = '/videos/hotel-pg-hero-desktop.mp4?v=20261106-2';

const Hero: React.FC = () => {
  return (
    <div
      id="home"
      className="relative h-[54dvh] min-h-[420px] max-h-[560px] w-full overflow-hidden bg-[#0a0a0a] md:h-screen md:min-h-0 md:max-h-none"
    >
      {/* スマートフォン・デスクトップとも、トップは文字なしの自動再生紹介動画 */}
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={HERO_IMAGE}
        aria-hidden="true"
      >
        <source src={HERO_DESKTOP_VIDEO} type="video/mp4" />
      </video>

      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center text-white">
        {/* デスクトップのスクロール案内は従来どおり */}
        <motion.div
          className="absolute bottom-12 hidden flex-col items-center gap-2 opacity-60 md:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <span className="writing-vertical h-16 border-r border-white/50 pr-2 text-[10px] uppercase tracking-widest">Scroll</span>
          <motion.div
            className="h-12 w-px bg-white"
            animate={{ scaleY: [0, 1, 0], transformOrigin: ['top', 'top', 'bottom'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
