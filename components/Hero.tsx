import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HERO_IMAGE } from '../constants';

const HERO_VIDEO = '/videos/hotel-pg-hero-desktop.mp4?v=20261106-2';

const fadeUp = (delay: number) => ({
  initial: { y: 16, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.9, delay, ease: 'easeOut' as const },
});

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative w-full md:h-screen">
      {/* スマートフォン: コピー → 余白と角丸の動画 → 予約ボタンの順に並べる */}
      <div className="flex min-h-[88svh] flex-col items-center bg-background px-5 pb-6 pt-16 md:hidden">
        {/* 上下の余白を1:1.5にして、動画が画面の中央より少し上に来るようにする */}
        <div className="flex-[1]" aria-hidden="true" />
        <motion.h1
          className="text-center font-display text-[1.85rem] font-light leading-[1.5] tracking-[0.12em] text-textMain"
          {...fadeUp(0.3)}
        >
          島で暮らすように
          <br />
          泊まる
        </motion.h1>
        <motion.p
          className="mt-4 text-center font-serif text-[12px] font-light leading-6 tracking-[0.16em] text-textMain/80"
          {...fadeUp(0.5)}
        >
          しまなみ海道・因島
        </motion.p>
        <motion.div
          className="mt-7 relative aspect-video w-full overflow-hidden rounded-[16px] bg-black shadow-[0_14px_35px_rgba(17,29,35,0.16)]"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.8, ease: 'easeOut' }}
        >
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_IMAGE}
            aria-label="HOTEL PG紹介動画"
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        </motion.div>
        <motion.div className="mt-11 flex flex-col items-center" {...fadeUp(1.2)}>
          <Link
            href="/reserve"
            className="inline-flex min-h-11 items-center justify-center border border-textMain/70 px-9 font-serif text-[13px] tracking-[0.24em] text-textMain transition-colors hover:bg-textMain hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            空室・ご予約
          </Link>
        </motion.div>
        <div className="flex-[1.5]" aria-hidden="true" />
      </div>

      {/* デスクトップ: 従来どおり全画面の自動再生動画 */}
      <div className="relative hidden h-full w-full overflow-hidden bg-[#0a0a0a] md:block">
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
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <motion.div
          className="pointer-events-none absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white opacity-60"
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
