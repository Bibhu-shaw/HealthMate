import { motion } from "framer-motion";
import React from 'react';

export const WorkoutGuy = ({ exercise = 'running', size = 80 }: { exercise?: 'running' | 'jumping' | 'squats' | 'pushups' | 'yoga'; size?: number }) => {
  const animations = {
    running: {
      body: {
        rotate: [0, -5, 0, 5, 0],
        y: [0, -3, 0, -3, 0],
      },
      leftArm: {
        rotate: [0, -45, 0, 45, 0],
      },
      rightArm: {
        rotate: [0, 45, 0, -45, 0],
      },
      leftLeg: {
        rotate: [0, 30, 0, -30, 0],
      },
      rightLeg: {
        rotate: [0, -30, 0, 30, 0],
      },
    },
    jumping: {
      body: {
        y: [0, -20, 0],
        scale: [1, 0.95, 1],
      },
      leftArm: {
        rotate: [0, -160, 0],
      },
      rightArm: {
        rotate: [0, -160, 0],
      },
      leftLeg: {
        rotate: [0, 0, 0],
      },
      rightLeg: {
        rotate: [0, 0, 0],
      },
    },
    squats: {
      body: {
        y: [0, 10, 0],
        scaleY: [1, 0.85, 1],
      },
      leftArm: {
        rotate: [0, -90, 0],
      },
      rightArm: {
        rotate: [0, -90, 0],
      },
      leftLeg: {
        rotate: [0, 45, 0],
      },
      rightLeg: {
        rotate: [0, 45, 0],
      },
    },
    pushups: {
      body: {
        rotate: [0, 0, 0],
        y: [0, 5, 0],
      },
      leftArm: {
        rotate: [-90, -110, -90],
      },
      rightArm: {
        rotate: [-90, -110, -90],
      },
      leftLeg: {
        rotate: [0, 0, 0],
      },
      rightLeg: {
        rotate: [0, 0, 0],
      },
    },
    yoga: {
      body: {
        rotate: [0, 5, 0, -5, 0],
      },
      leftArm: {
        rotate: [0, -120, 0],
      },
      rightArm: {
        rotate: [0, -120, 0],
      },
      leftLeg: {
        rotate: [0, 20, 0],
      },
      rightLeg: {
        rotate: [0, 0, 0],
      },
    },
  };

  const anim = animations[exercise];
  const duration = exercise === 'jumping' ? 1 : exercise === 'squats' ? 1.5 : 2;

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
      <motion.g
        animate={anim.body}
        transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Head */}
        <motion.circle
          cx="50"
          cy="25"
          r="10"
          fill="url(#gradientHead)"
          strokeWidth="2"
          stroke="#A4DE02"
        />
        
        {/* Body */}
        <motion.rect
          x="43"
          y="35"
          width="14"
          height="25"
          rx="3"
          fill="url(#gradientBody)"
          strokeWidth="2"
          stroke="#556B2F"
        />
        
        {/* Left Arm */}
        <motion.g
          style={{ transformOrigin: '45px 40px' }}
          animate={anim.leftArm}
          transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="38"
            y="38"
            width="5"
            height="20"
            rx="2"
            fill="url(#gradientLimb)"
            strokeWidth="1.5"
            stroke="#A4DE02"
          />
        </motion.g>
        
        {/* Right Arm */}
        <motion.g
          style={{ transformOrigin: '55px 40px' }}
          animate={anim.rightArm}
          transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="57"
            y="38"
            width="5"
            height="20"
            rx="2"
            fill="url(#gradientLimb)"
            strokeWidth="1.5"
            stroke="#A4DE02"
          />
        </motion.g>
        
        {/* Left Leg */}
        <motion.g
          style={{ transformOrigin: '46px 60px' }}
          animate={anim.leftLeg}
          transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="43"
            y="60"
            width="5"
            height="25"
            rx="2"
            fill="url(#gradientLeg)"
            strokeWidth="1.5"
            stroke="#556B2F"
          />
        </motion.g>
        
        {/* Right Leg */}
        <motion.g
          style={{ transformOrigin: '54px 60px' }}
          animate={anim.rightLeg}
          transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="52"
            y="60"
            width="5"
            height="25"
            rx="2"
            fill="url(#gradientLeg)"
            strokeWidth="1.5"
            stroke="#556B2F"
          />
        </motion.g>
      </motion.g>

      {/* Gradients */}
      <defs>
        <linearGradient id="gradientHead" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A4DE02" />
          <stop offset="100%" stopColor="#8BC600" />
        </linearGradient>
        <linearGradient id="gradientBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#556B2F" />
          <stop offset="100%" stopColor="#6B8E3A" />
        </linearGradient>
        <linearGradient id="gradientLimb" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A4DE02" />
          <stop offset="100%" stopColor="#8BC600" />
        </linearGradient>
        <linearGradient id="gradientLeg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6B8E3A" />
          <stop offset="100%" stopColor="#556B2F" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default WorkoutGuy;