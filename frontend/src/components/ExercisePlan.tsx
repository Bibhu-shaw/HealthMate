import { motion } from "framer-motion";
import React from "react"; 
import { Dumbbell, Clock, Flame, Target } from 'lucide-react';
import WorkoutGuy from './WorkoutAnimations';


export default function ExercisePlan() {
  const exercises = [
    {
      name: 'Push-ups',
      duration: '3 sets x 15 reps',
      calories: 50,
      difficulty: 'Intermediate',
      color: '#A4DE02',
    },
    {
      name: 'Squats',
      duration: '3 sets x 20 reps',
      calories: 80,
      difficulty: 'Beginner',
      color: '#8BC600',
    },
    {
      name: 'Plank',
      duration: '3 sets x 60 sec',
      calories: 40,
      difficulty: 'Intermediate',
      color: '#556B2F',
    },
    {
      name: 'Lunges',
      duration: '3 sets x 12 reps',
      calories: 60,
      difficulty: 'Beginner',
      color: '#6B8E3A',
    },
    {
      name: 'Burpees',
      duration: '3 sets x 10 reps',
      calories: 100,
      difficulty: 'Advanced',
      color: '#A4DE02',
    },
    {
      name: 'Mountain Climbers',
      duration: '3 sets x 30 sec',
      calories: 70,
      difficulty: 'Intermediate',
      color: '#8BC600',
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
          <h2 style={styles.title}>Your Exercise Plan</h2>
          <p style={styles.subtitle}>Personalized workout routine for your fitness goals</p>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={styles.startBtn}
        >
          <Dumbbell size={20} />
          <span>Start Workout</span>
        </motion.div>
      </motion.div>

      {/* Animated Workout Figure */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={styles.animationContainer}
      >
        <WorkoutGuy />
      </motion.div>

      {/* Exercise Cards */}
      <div style={styles.exerciseGrid}>
        {exercises.map((exercise, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            style={styles.exerciseCard}
          >
            <div style={{ ...styles.exerciseIcon, background: exercise.color }}>
              <Dumbbell size={28} color="#fff" />
            </div>
            <h3 style={styles.exerciseName}>{exercise.name}</h3>
            <div style={styles.exerciseDetails}>
              <div style={styles.detail}>
                <Clock size={16} color="#A4DE02" />
                <span>{exercise.duration}</span>
              </div>
              <div style={styles.detail}>
                <Flame size={16} color="#FF6B35" />
                <span>{exercise.calories} cal</span>
              </div>
              <div style={styles.detail}>
                <Target size={16} color="#556B2F" />
                <span>{exercise.difficulty}</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={styles.exerciseBtn}
            >
              Start Exercise
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '0',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  title: {
    color: '#fff',
    margin: 0,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    margin: '8px 0 0 0',
  },
  startBtn: {
    padding: '12px 24px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #A4DE02 0%, #556B2F 100%)',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  animationContainer: {
    marginBottom: '32px',
  },
  exerciseGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
  },
  exerciseCard: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  exerciseIcon: {
    width: '64px',
    height: '64px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '8px',
  },
  exerciseName: {
    color: '#fff',
    margin: 0,
  },
  exerciseDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  detail: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  exerciseBtn: {
    padding: '12px',
    borderRadius: '10px',
    background: 'rgba(164, 222, 2, 0.1)',
    border: '1px solid rgba(164, 222, 2, 0.3)',
    color: '#A4DE02',
    cursor: 'pointer',
    marginTop: 'auto',
  },
};
