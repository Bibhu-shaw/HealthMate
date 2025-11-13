import { motion } from "framer-motion";
import React from 'react';
import { Dumbbell, Clock, Flame, Play, Target, TrendingUp, Zap } from 'lucide-react';

export default function WorkoutPlan() {
  const exercises = [
    {
      name: 'Warm-up',
      duration: '10 min',
      calories: 60,
      exercises: [
        { name: 'Jumping Jacks', sets: '2 sets', reps: '30 sec each' },
        { name: 'Arm Circles', sets: '2 sets', reps: '15 each direction' },
        { name: 'Leg Swings', sets: '2 sets', reps: '10 each leg' },
        { name: 'Dynamic Stretching', sets: '1 set', reps: '5 min' },
      ],
      color: '#FF9F43',
    },
    {
      name: 'Cardio Blast',
      duration: '20 min',
      calories: 240,
      exercises: [
        { name: 'Running/Treadmill', sets: '', reps: '10 min' },
        { name: 'High Knees', sets: '3 sets', reps: '45 sec' },
        { name: 'Burpees', sets: '3 sets', reps: '12 reps' },
        { name: 'Mountain Climbers', sets: '3 sets', reps: '30 sec' },
      ],
      color: '#FF6B35',
    },
    {
      name: 'Strength Training',
      duration: '35 min',
      calories: 290,
      exercises: [
        { name: 'Push-ups', sets: '4 sets', reps: '15 reps' },
        { name: 'Squats', sets: '4 sets', reps: '20 reps' },
        { name: 'Dumbbell Rows', sets: '3 sets', reps: '12 each arm' },
        { name: 'Lunges', sets: '3 sets', reps: '12 each leg' },
        { name: 'Plank', sets: '3 sets', reps: '60 sec' },
        { name: 'Dumbbell Curls', sets: '3 sets', reps: '15 reps' },
      ],
      color: '#2ED573',
    },
    {
      name: 'Cool Down',
      duration: '10 min',
      calories: 40,
      exercises: [
        { name: 'Static Stretching', sets: '1 set', reps: '5 min' },
        { name: 'Yoga Poses', sets: '1 set', reps: '3 min' },
        { name: 'Deep Breathing', sets: '1 set', reps: '2 min' },
      ],
      color: '#26D0CE',
    },
  ];

  const weeklySchedule = [
    { day: 'Monday', focus: 'Full Body', intensity: 'High', emoji: '💪' },
    { day: 'Tuesday', focus: 'Cardio & Core', intensity: 'Medium', emoji: '🏃' },
    { day: 'Wednesday', focus: 'Upper Body', intensity: 'High', emoji: '🔥' },
    { day: 'Thursday', focus: 'Rest/Yoga', intensity: 'Low', emoji: '🧘' },
    { day: 'Friday', focus: 'Lower Body', intensity: 'High', emoji: '⚡' },
    { day: 'Saturday', focus: 'HIIT Training', intensity: 'High', emoji: '🎯' },
    { day: 'Sunday', focus: 'Active Recovery', intensity: 'Low', emoji: '🚶' },
  ];

  const totalDuration = exercises.reduce((sum, ex) => sum + parseInt(ex.duration), 0);
  const totalCalories = exercises.reduce((sum, ex) => sum + ex.calories, 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={styles.container}
    >
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={styles.header}
      >
        <div style={styles.headerTitle}>
          <motion.div
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            <Dumbbell size={32} color="#2ED573" />
          </motion.div>
          <div>
            <h2 style={styles.title}>Your Workout Plan</h2>
            <p style={styles.subtitle}>Designed for maximum results</p>
          </div>
        </div>
        
        <div style={styles.totals}>
          <motion.div
            style={{...styles.totalCard, borderLeft: '3px solid #2ED573'}}
            whileHover={{ scale: 1.05 }}
          >
            <Clock size={20} color="#2ED573" />
            <div>
              <h4 style={styles.totalValue}>{totalDuration} min</h4>
              <p style={styles.totalLabel}>Total Duration</p>
            </div>
          </motion.div>
          <motion.div
            style={{...styles.totalCard, borderLeft: '3px solid #FF6B35'}}
            whileHover={{ scale: 1.05 }}
          >
            <Flame size={20} color="#FF6B35" />
            <div>
              <h4 style={styles.totalValue}>{totalCalories}</h4>
              <p style={styles.totalLabel}>Calories Burned</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Exercises Grid */}
      <div style={styles.exercisesGrid}>
        {exercises.map((workout, index) => (
          <motion.div
            key={workout.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, type: 'spring' }}
            whileHover={{
              scale: 1.02,
              boxShadow: `0 20px 60px ${workout.color}40`,
            }}
            style={{
              ...styles.workoutCard,
              borderLeft: `4px solid ${workout.color}`,
            }}
          >
            {/* Card Header */}
            <div style={styles.workoutHeader}>
              <h3 style={styles.workoutName}>{workout.name}</h3>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={{
                  ...styles.playBtn,
                  background: `${workout.color}30`,
                }}
              >
                <Play size={20} color={workout.color} fill={workout.color} />
              </motion.button>
            </div>

            {/* Stats */}
            <div style={styles.stats}>
              <div style={{...styles.stat, color: workout.color}}>
                <Clock size={18} />
                <span>{workout.duration}</span>
              </div>
              <div style={{...styles.stat, color: workout.color}}>
                <Flame size={18} />
                <span>{workout.calories} cal</span>
              </div>
            </div>

            {/* Exercise List */}
            <div style={styles.exerciseList}>
              {workout.exercises.map((exercise, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + i * 0.05 + 0.2 }}
                  whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
                  style={styles.exerciseItem}
                >
                  <motion.div
                    style={{...styles.exerciseBullet, borderColor: workout.color}}
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                  <div style={styles.exerciseDetails}>
                    <span style={styles.exerciseName}>{exercise.name}</span>
                    <div style={styles.exerciseMeta}>
                      {exercise.sets && <span style={styles.metaItem}>{exercise.sets}</span>}
                      <span style={styles.metaItem}>{exercise.reps}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Weekly Schedule */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={styles.schedule}
      >
        <div style={styles.scheduleHeader}>
          <h3 style={styles.scheduleTitle}>
            <Target size={24} color="#FF6B35" />
            Weekly Schedule
          </h3>
          <motion.div
            style={styles.streakBadge}
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <Zap size={16} />
            <span>7 Day Plan</span>
          </motion.div>
        </div>
        
        <div style={styles.scheduleGrid}>
          {weeklySchedule.map((day, index) => {
            const intensityColor =
              day.intensity === 'High'
                ? '#FF6B35'
                : day.intensity === 'Medium'
                ? '#FF9F43'
                : '#2ED573';

            return (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                whileHover={{
                  y: -5,
                  boxShadow: `0 10px 30px ${intensityColor}30`,
                }}
                style={{
                  ...styles.scheduleCard,
                  borderTop: `3px solid ${intensityColor}`,
                }}
              >
                <span style={styles.dayEmoji}>{day.emoji}</span>
                <h4 style={styles.dayName}>{day.day}</h4>
                <p style={styles.focus}>{day.focus}</p>
                <span
                  style={{
                    ...styles.intensity,
                    background: `${intensityColor}20`,
                    color: intensityColor,
                  }}
                >
                  {day.intensity}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        style={styles.tips}
      >
        <h3 style={styles.tipsTitle}>
          <TrendingUp size={24} color="#2ED573" />
          Workout Tips
        </h3>
        <div style={styles.tipsGrid}>
          {[
            { icon: '🔥', text: 'Always warm up before intense exercise' },
            { icon: '💧', text: 'Stay hydrated throughout your workout' },
            { icon: '📏', text: 'Focus on proper form over speed' },
            { icon: '😴', text: 'Get 7-8 hours of sleep for recovery' },
            { icon: '📊', text: 'Track your progress weekly' },
            { icon: '🎯', text: 'Be consistent - results take time' },
          ].map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              whileHover={{ scale: 1.05, x: 5 }}
              style={styles.tipCard}
            >
              <span style={styles.tipIcon}>{tip.icon}</span>
              <span style={styles.tipText}>{tip.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '20px 0',
  },
  header: {
    marginBottom: '32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '24px',
  },
  headerTitle: {
    display: 'flex',
    gap: '16px',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    margin: '0 0 4px 0',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    margin: 0,
  },
  totals: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  totalCard: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    padding: '16px 20px',
    borderRadius: '14px',
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  totalValue: {
    color: '#fff',
    margin: '0 0 4px 0',
  },
  totalLabel: {
    color: 'rgba(255, 255, 255, 0.6)',
    margin: 0,
  },
  exercisesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '24px',
    marginBottom: '40px',
  },
  workoutCard: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  workoutHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  workoutName: {
    color: '#fff',
    margin: 0,
  },
  playBtn: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  stats: {
    display: 'flex',
    gap: '16px',
    marginBottom: '20px',
  },
  stat: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  exerciseList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  exerciseItem: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    padding: '12px',
    borderRadius: '10px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  exerciseBullet: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    border: '2px solid',
    flexShrink: 0,
  },
  exerciseDetails: {
    flex: 1,
  },
  exerciseName: {
    color: 'rgba(255, 255, 255, 0.9)',
    display: 'block',
    marginBottom: '4px',
  },
  exerciseMeta: {
    display: 'flex',
    gap: '12px',
  },
  metaItem: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  schedule: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    marginBottom: '40px',
  },
  scheduleHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  scheduleTitle: {
    color: '#fff',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  streakBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: 'rgba(255, 159, 67, 0.2)',
    border: '1px solid rgba(255, 159, 67, 0.3)',
    borderRadius: '12px',
    color: '#FF9F43',
  },
  scheduleGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '16px',
  },
  scheduleCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    padding: '20px',
    borderRadius: '14px',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  dayEmoji: {
    display: 'block',
    marginBottom: '12px',
  },
  dayName: {
    color: '#fff',
    margin: '0 0 8px 0',
  },
  focus: {
    color: 'rgba(255, 255, 255, 0.7)',
    margin: '0 0 12px 0',
  },
  intensity: {
    display: 'inline-block',
    padding: '6px 14px',
    borderRadius: '8px',
  },
  tips: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  tipsTitle: {
    color: '#fff',
    marginTop: 0,
    marginBottom: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  tipsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '16px',
  },
  tipCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    padding: '16px',
    borderRadius: '12px',
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  tipIcon: {
  },
  tipText: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
};
