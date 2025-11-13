import { motion } from "framer-motion";
import React from "react"; 
import { TrendingUp } from 'lucide-react';

interface FitnessChartProps {
  delay: number;
}

export default function FitnessChart({ delay }: FitnessChartProps) {
  const weekData = [
    { day: 'Mon', value: 72, calories: 1420 },
    { day: 'Tue', value: 85, calories: 1680 },
    { day: 'Wed', value: 68, calories: 1350 },
    { day: 'Thu', value: 92, calories: 1820 },
    { day: 'Fri', value: 78, calories: 1540 },
    { day: 'Sat', value: 95, calories: 1880 },
    { day: 'Sun', value: 88, calories: 1740 },
  ];

  const maxValue = Math.max(...weekData.map((d) => d.value));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      style={styles.container}
    >
      <div style={styles.header}>
        <div style={styles.titleSection}>
          <TrendingUp size={24} color="#2ED573" />
          <h3 style={styles.title}>Weekly Performance</h3>
        </div>
        <motion.div
          style={styles.badge}
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <span>↑ 15% vs last week</span>
        </motion.div>
      </div>

      <div style={styles.chart}>
        {weekData.map((data, index) => {
          const height = (data.value / maxValue) * 100;
          const isToday = index === 4; // Friday for demo
          
          return (
            <motion.div
              key={data.day}
              style={styles.barContainer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: delay + 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              <div style={styles.barWrapper}>
                {/* Hover Tooltip */}
                <motion.div
                  style={styles.tooltip}
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                >
                  <span style={styles.tooltipValue}>{data.calories} cal</span>
                  <span style={styles.tooltipLabel}>{data.value}%</span>
                </motion.div>

                {/* Bar with Slide Up Animation */}
                <motion.div
                  style={{
                    ...styles.bar,
                    height: `${height}%`,
                    background: isToday
                      ? 'linear-gradient(180deg, #FF6B35 0%, #FF9F43 100%)'
                      : 'linear-gradient(180deg, #2ED573 0%, #26D0CE 100%)',
                    boxShadow: isToday
                      ? '0 -4px 20px rgba(255, 107, 53, 0.5)'
                      : '0 -4px 20px rgba(46, 213, 115, 0.3)',
                  }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    delay: delay + 0.2 + index * 0.05,
                    duration: 0.6,
                    type: 'spring',
                    bounce: 0.4,
                  }}
                >
                  {/* Shimmer Effect */}
                  <motion.div
                    style={styles.shimmer}
                    animate={{
                      top: ['-100%', '200%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: delay + 1 + index * 0.2,
                    }}
                  />
                </motion.div>
              </div>

              {/* Day Label with Fade In */}
              <motion.span
                style={{
                  ...styles.dayLabel,
                  color: isToday ? '#FF6B35' : 'rgba(255, 255, 255, 0.6)',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + 0.5 + index * 0.05 }}
              >
                {data.day}
                {isToday && (
                  <motion.span
                    style={styles.todayDot}
                    animate={{
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                    }}
                  />
                )}
              </motion.span>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 1 }}
        style={styles.summary}
      >
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Avg Calories</span>
          <span style={{...styles.summaryValue, color: '#FF6B35'}}>1,633</span>
        </div>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Best Day</span>
          <span style={{...styles.summaryValue, color: '#2ED573'}}>Saturday</span>
        </div>
        <div style={styles.summaryItem}>
          <span style={styles.summaryLabel}>Consistency</span>
          <span style={{...styles.summaryValue, color: '#FF9F43'}}>100%</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  titleSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  title: {
    color: '#fff',
    margin: 0,
  },
  badge: {
    padding: '8px 16px',
    background: 'rgba(46, 213, 115, 0.1)',
    border: '1px solid rgba(46, 213, 115, 0.3)',
    borderRadius: '12px',
    color: '#2ED573',
  },
  chart: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    gap: '16px',
    height: '250px',
    marginBottom: '24px',
  },
  barContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
    position: 'relative',
  },
  barWrapper: {
    width: '100%',
    height: '200px',
    display: 'flex',
    alignItems: 'flex-end',
    position: 'relative',
  },
  bar: {
    width: '100%',
    borderRadius: '12px 12px 0 0',
    transformOrigin: 'bottom',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '20px',
  },
  shimmer: {
    position: 'absolute',
    top: '-100%',
    left: 0,
    right: 0,
    height: '100%',
    background: 'linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
  },
  tooltip: {
    position: 'absolute',
    top: '-45px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'rgba(0, 0, 0, 0.9)',
    backdropFilter: 'blur(10px)',
    padding: '8px 12px',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    whiteSpace: 'nowrap',
    zIndex: 10,
  },
  tooltipValue: {
    color: '#FF6B35',
  },
  tooltipLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  dayLabel: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  todayDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#FF6B35',
    display: 'block',
  },
  summary: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '16px',
    paddingTop: '24px',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  },
  summaryItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    textAlign: 'center',
  },
  summaryLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  summaryValue: {
  },
};
