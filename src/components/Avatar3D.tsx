import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const Avatar3D: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse Parallax Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [8, -8]);
  const lightX = useTransform(smoothMouseX, [-0.5, 0.5], ['-20%', '20%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] xl:max-w-[480px] mx-auto select-none perspective-[1200px]"
    >
      {/* Dynamic Atmospheric Glows behind avatar */}
      <motion.div
        style={{ x: lightX }}
        className="absolute -inset-4 sm:-inset-8 rounded-full bg-gradient-to-tr from-blush-500/25 via-fuchsia-600/15 to-icy-500/20 blur-3xl -z-10 pointer-events-none"
      />
      <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-blush-500/10 blur-[80px] -z-10 pointer-events-none" />

      {/* Decorative 3D Ambient Ring */}
      <div className="absolute inset-0 rounded-full border border-white/[0.06] -z-10 scale-95 animate-pulse-subtle pointer-events-none" />
      <div className="absolute inset-4 rounded-full border border-blush-500/[0.08] -z-10 scale-105 pointer-events-none" />

      {/* Interactive 3D Avatar Container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full flex items-center justify-center"
      >
        {/* Floating motion wrapper */}
        <motion.div
          animate={{
            y: [0, -14, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)] filter"
        >
          <img
            src="/samiha-avatar.png"
            alt="Samiha Khan — 3D Female Software Developer"
            className="w-full h-auto max-h-[520px] sm:max-h-[580px] lg:max-h-[640px] object-contain drop-shadow-[0_0_25px_rgba(244,63,94,0.18)]"
            loading="eager"
          />

          {/* Floating Developer Holographic Badges */}
          <motion.div
            animate={{
              y: [0, 8, 0],
              x: [0, -4, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute -left-2 sm:-left-6 top-1/4 glass-panel px-3 py-1.5 rounded-xl border border-white/10 shadow-xl flex items-center gap-2 backdrop-blur-md"
          >
            <div className="w-2 h-2 rounded-full bg-blush-400 animate-ping"></div>
            <div className="text-[11px] font-mono font-semibold text-white tracking-wide">
              MERN • Laravel
            </div>
          </motion.div>

          <motion.div
            animate={{
              y: [0, -8, 0],
              x: [0, 5, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute -right-2 sm:-right-6 bottom-1/4 glass-panel px-3 py-1.5 rounded-xl border border-white/10 shadow-xl flex items-center gap-2 backdrop-blur-md"
          >
            <div className="w-2 h-2 rounded-full bg-icy-400"></div>
            <div className="text-[11px] font-mono font-semibold text-white tracking-wide">
              Flutter • Systems
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};
