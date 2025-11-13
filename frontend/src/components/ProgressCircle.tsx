import { motion } from "framer-motion";
import React from 'react';
import { useEffect, useState } from 'react';

interface ProgressCircleProps {
  label: string;
  value: number;
  max: number;
  color: string;
  delay: number;
}

export default function ProgressCircle({ label, value, max, color, delay }: ProgressCircleProps) {
  const [count, setCount] = useState(0);
  const percentage = (value / max) * 100;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Count up animation
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let currentStep = 0;

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        currentStep++;
        setCount(Math.min(Math.round(increment * currentStep), value));
        
        if (currentStep >= steps) {
          clearInterval(interval);
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, type: 'spring', bounce: 0.5 }}
      style={styles.container}
    >
      <motion.div
        style={styles.circleContainer}
        whileHover={{ scale: 1.1 }}
      >
        <svg width="120" height="120" style={styles.svg}>
          {/* Background Circle */}
          <circle
            cx="60"
            cy="60"
            r="45"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="8"
            fill="none"
          />
          
          {/* Progress Circle with Breathing Animation */}
          <motion.circle
            cx="60"
            cy="60"
            r="45"
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 60 60)"
            initial={{ strokeDashoffset: circumference }}
            animate={{
              strokeDashoffset,
            }}
            transition={{
              delay: delay + 0.2,
              duration: 1.5,
              ease: 'easeOut',
            }}
            style={{
              filter: `drop-shadow(0 0 8px ${color})`,
            }}
          />
          
          {/* Glow Effect */}
          <motion.circle
            cx="60"
            cy="60"
            r="45"
            stroke={color}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 60 60)"
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            style={{
              filter: `blur(8px)`,
            }}
          />
        </svg>

        {/* Center Text with Count Up */}
        <div style={styles.centerText}>
          <motion.span
            style={{ ...styles.percentage, color }}
            key={count}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
          >
            {count}%
          </motion.span>
        </div>
      </motion.div>

      {/* Label with Fade In */}
      <motion.p
        style={styles.label}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 0.5 }}
      >
        {label}
      </motion.p>
    </motion.div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  circleContainer: {
    position: 'relative',
    cursor: 'pointer',
  },
  svg: {
    transform: 'rotate(0deg)',
  },
  centerText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
  },
  percentage: {
  },
  label: {
    color: 'rgba(255, 255, 255, 0.8)',
    margin: 0,
  },
};
