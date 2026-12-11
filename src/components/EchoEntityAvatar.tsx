import { motion } from 'motion/react';

interface EchoEntityAvatarProps {
  mood: 'guarded' | 'curious' | 'trusting' | 'awakened';
}

export function EchoEntityAvatar({ mood }: EchoEntityAvatarProps) {
  const ringColor =
    mood === 'awakened'
      ? '#A78BFA'
      : mood === 'trusting'
        ? '#22D3EE'
        : mood === 'guarded'
          ? '#F59E0B'
          : '#38BDF8';

  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-[#050814]">
      <motion.svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="16"
          stroke={ringColor}
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <polygon
          points="20,6 32,20 20,34 8,20"
          stroke={ringColor}
          strokeOpacity="0.85"
          strokeWidth="1.4"
        />
      </motion.svg>
      <motion.div
        className="absolute h-3 w-3 rounded-full"
        style={{ backgroundColor: ringColor, boxShadow: `0 0 14px ${ringColor}` }}
        animate={{ scale: [1, 1.22, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
    </div>
  );
}
