import {HTMLMotionProps, motion} from 'motion/react';
import {ReactNode} from 'react';

export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Replay smoothly every time an element enters the viewport without edge-threshold flickering
export const VIEWPORT_CONFIG = {
  once: false,
  amount: 'some',
} as const;

export const staggerContainerVariants = {
  hidden: {opacity: 0},
  visible: (stagger = 0.09) => ({
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.04,
    },
  }),
};

export const fadeUpItemVariants = {
  hidden: {opacity: 0, y: 20},
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_SMOOTH,
    },
  },
};

export const scaleRevealVariants = {
  hidden: {opacity: 0, scale: 0.95, y: 16},
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_SMOOTH,
    },
  },
};

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

// Structural grid/list container; individual StaggerChild/MotionCard items animate on their own viewport entry
// so tall multi-row grids replay per-card when scrolling up and down.
export function RevealGroup({children, className = ''}: RevealGroupProps) {
  return <div className={className}>{children}</div>;
}

interface RevealItemProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
}

export function RevealItem({children, delay = 0, className = '', ...rest}: RevealItemProps) {
  return (
    <motion.div
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={VIEWPORT_CONFIG}
      transition={{duration: 0.55, delay, ease: EASE_SMOOTH}}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerChildProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
}

export function StaggerChild({children, delay = 0, className = '', ...rest}: StaggerChildProps) {
  return (
    <motion.div
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={VIEWPORT_CONFIG}
      transition={{duration: 0.52, delay, ease: EASE_SMOOTH}}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface MotionCardProps {
  children: ReactNode;
  className?: string;
  staggerChild?: boolean;
  highlightGlow?: boolean;
  delay?: number;
}

export function MotionCard({
  children,
  className = '',
  highlightGlow = false,
  delay = 0,
}: MotionCardProps) {
  return (
    <motion.div
      initial={{opacity: 0, y: 22}}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {duration: 0.52, delay, ease: EASE_SMOOTH},
      }}
      viewport={VIEWPORT_CONFIG}
      whileHover={{
        y: -4,
        scale: 1.01,
        transition: {duration: 0.2, ease: EASE_SMOOTH},
      }}
      className={`group relative overflow-hidden transition-colors duration-200 ${
        highlightGlow ? 'hover:shadow-[0_18px_45px_-18px_rgba(0,145,255,0.4)]' : ''
      } ${className}`}
    >
      {/* Subtle interactive blue top-border sheen on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/65 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  );
}

export function FloatingDevice({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      animate={{y: [0, -7, 0]}}
      transition={{
        duration: 5.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AmbientBlueBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{
          x: [-24, 24, -24],
          y: [-12, 16, -12],
          opacity: [0.14, 0.22, 0.14],
        }}
        transition={{duration: 14, repeat: Infinity, ease: 'easeInOut'}}
        className="absolute -top-36 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[#0091FF] blur-[140px]"
      />
      <motion.div
        animate={{
          x: [20, -20, 20],
          y: [10, -14, 10],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{duration: 18, repeat: Infinity, ease: 'easeInOut'}}
        className="absolute -bottom-24 right-0 h-[360px] w-[460px] rounded-full bg-blue-500 blur-[130px]"
      />
    </div>
  );
}
