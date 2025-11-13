import { motion } from "framer-motion";
import React from 'react';
import { TrendingUp, TrendingDown, Activity, Target } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ProgressTracking() {
  const weightData = [
    { date: 'Week 1', weight: 82 },
    { date: 'Week 2', weight: 81.2 },
    { date: 'Week 3', weight: 80.5 },
    { date: 'Week 4', weight: 79.8 },
    { date: 'Week 5', weight: 79.2 },
    { date: 'Week 6', weight: 78.5 },
  ];

  const caloriesData = [
    { day: 'Mon', calories: 2000 },
    { day: 'Tue', calories: 2200 },
    { day: 'Wed', calories: 1900 },
    { day: 'Thu', calories: 2100 },
    { day: 'Fri', calories: 2050 },
    { day: 'Sat', calories: 2300 },
    { day: 'Sun', calories: 2150 },
  ];

  const stats = [
    {
      label: 'Weight Lost',
      value: '3.5 kg',
      change: '-4.3%',
      trend: 'down',
      color: '#A4DE02',
      icon: TrendingDown,
    },
    {
      label: 'Avg. Calories',
      value: '2,100',
      change: '+5%',
      trend: 'up',
      color: '#556B2F',
      icon: Activity,
    },
    {
      label: 'Goal Progress',
      value: '68%',
      change: '+12%',
      trend: 'up',
      color: '#8BC600',
      icon: Target,
    },
  ];

  return (
    <div style={styles.container}>
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={styles.header}
      >
        <div>
          <h2 style={styles.title}>Progress Tracking</h2>
          <p style={styles.subtitle}>Monitor your fitness journey</p>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            style={styles.statCard}
          >
            <div style={{ ...styles.statIcon, background: stat.color }}>
              <stat.icon size={24} color="#fff" />
            </div>
            <div style={styles.statContent}>
              <p style={styles.statLabel}>{stat.label}</p>
              <h3 style={styles.statValue}>{stat.value}</h3>
              <p style={{ ...styles.statChange, color: stat.trend === 'down' ? '#A4DE02' : '#8BC600' }}>
                {stat.change} this month
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Weight Progress Chart */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={styles.chartCard}
      >
        <h3 style={styles.chartTitle}>Weight Progress</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis dataKey="date" stroke="rgba(255, 255, 255, 0.5)" />
            <YAxis stroke="rgba(255, 255, 255, 0.5)" />
            <Tooltip 
              contentStyle={{ 
                background: 'rgba(26, 26, 26, 0.95)', 
                border: '1px solid rgba(164, 222, 2, 0.3)',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="weight" 
              stroke="#A4DE02" 
              strokeWidth={3}
              dot={{ fill: '#A4DE02', r: 6 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Calories Chart */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={styles.chartCard}
      >
        <h3 style={styles.chartTitle}>Weekly Calorie Intake</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={caloriesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis dataKey="day" stroke="rgba(255, 255, 255, 0.5)" />
            <YAxis stroke="rgba(255, 255, 255, 0.5)" />
            <Tooltip 
              contentStyle={{ 
                background: 'rgba(26, 26, 26, 0.95)', 
                border: '1px solid rgba(85, 107, 47, 0.3)',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="calories" 
              stroke="#556B2F" 
              fill="url(#colorCalories)"
              strokeWidth={2}
            />
            <defs>
              <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#556B2F" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#556B2F" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '0',
  },
  header: {
    marginBottom: '32px',
  },
  title: {
    color: '#fff',
    margin: 0,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    margin: '8px 0 0 0',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '32px',
  },
  statCard: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  statIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  statContent: {
    flex: 1,
  },
  statLabel: {
    margin: '0 0 4px 0',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  statValue: {
    margin: '0 0 4px 0',
    color: '#fff',
  },
  statChange: {
    margin: 0,
  },
  chartCard: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    marginBottom: '24px',
  },
  chartTitle: {
    color: '#fff',
    marginTop: 0,
    marginBottom: '24px',
  },
};
