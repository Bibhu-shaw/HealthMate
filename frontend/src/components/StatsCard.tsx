import { motion } from "framer-motion";
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  subtitle: string;
  color: string;
  delay: number;
}

export default function StatsCard({ icon: Icon, title, value, subtitle, color, delay }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{
        y: -8,
        boxShadow: `0 20px 60px ${color}40`,
      }}
      style={{
        ...styles.card,
        borderLeft: `4px solid ${color}`,
      }}
    >
      {/* Icon with Rotation Animation */}
      <motion.div
        style={{
          ...styles.iconWrapper,
          background: `${color}20`,
        }}
        animate={{
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        whileHover={{
          rotate: 360,
          transition: { duration: 0.6 },
        }}
      >
        <Icon size={24} color={color} />
      </motion.div>

      <div style={styles.content}>
        <p style={styles.title}>{title}</p>
        
        {/* Value with Bounce In Animation */}
        <motion.h3
          style={styles.value}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: delay + 0.2,
            type: 'spring',
            bounce: 0.6,
          }}
        >
          {value}
        </motion.h3>
        
        <p style={styles.subtitle}>{subtitle}</p>
      </div>

      {/* Glow Effect */}
      <motion.div
        style={styles.glow}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />

      {/* Corner Accent */}
      <motion.div
        style={{
          ...styles.cornerAccent,
          background: color,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
    </motion.div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    position: 'relative',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  iconWrapper: {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  content: {
    position: 'relative',
    zIndex: 1,
  },
  title: {
    color: 'rgba(255, 255, 255, 0.7)',
    margin: '0 0 8px 0',
  },
  value: {
    color: '#fff',
    margin: '0 0 4px 0',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.5)',
    margin: 0,
  },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  cornerAccent: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    opacity: 0.1,
    filter: 'blur(20px)',
  },
};
