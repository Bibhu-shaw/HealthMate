import { motion } from "framer-motion";
import { Coffee, Sun, Sunset, Moon, Apple, ChefHat, Clock, Flame, Activity } from 'lucide-react';

import React from "react"; 
export default function DietPlan() {
  const meals = [
    {
      icon: Coffee,
      time: 'Breakfast',
      timeRange: '7:00 AM - 8:00 AM',
      items: ['Oatmeal with berries & nuts', 'Greek yogurt (200g)', 'Green tea', 'Boiled eggs (2)'],
      calories: 450,
      protein: 28,
      color: '#FF9F43',
    },
    {
      icon: Apple,
      time: 'Mid-Morning Snack',
      timeRange: '10:30 AM',
      items: ['Apple or Banana', 'Almonds (15-20)', 'Protein shake'],
      calories: 220,
      protein: 15,
      color: '#2ED573',
    },
    {
      icon: Sun,
      time: 'Lunch',
      timeRange: '1:00 PM - 2:00 PM',
      items: ['Grilled chicken breast (150g)', 'Brown rice (1 cup)', 'Mixed vegetables', 'Green salad'],
      calories: 580,
      protein: 42,
      color: '#FF6B35',
    },
    {
      icon: Sunset,
      time: 'Evening Snack',
      timeRange: '5:00 PM',
      items: ['Protein bar', 'Greek yogurt', 'Handful of walnuts'],
      calories: 250,
      protein: 20,
      color: '#26D0CE',
    },
    {
      icon: Moon,
      time: 'Dinner',
      timeRange: '8:00 PM - 9:00 PM',
      items: ['Grilled fish (salmon)', 'Quinoa', 'Steamed broccoli', 'Sweet potato'],
      calories: 520,
      protein: 38,
      color: '#8B5CF6',
    },
  ];

  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
  const totalProtein = meals.reduce((sum, meal) => sum + meal.protein, 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={styles.container}
    >
      {/* Header with Animation */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={styles.header}
      >
        <div style={styles.headerTitle}>
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <ChefHat size={32} color="#FF6B35" />
          </motion.div>
          <div>
            <h2 style={styles.title}>Your Personalized Diet Plan</h2>
            <p style={styles.subtitle}>Based on your fitness goals</p>
          </div>
        </div>
        
        <div style={styles.totals}>
          <motion.div
            style={{...styles.totalCard, borderLeft: '3px solid #FF6B35'}}
            whileHover={{ scale: 1.05 }}
          >
            <Flame size={20} color="#FF6B35" />
            <div>
              <h4 style={styles.totalValue}>{totalCalories}</h4>
              <p style={styles.totalLabel}>Total Calories</p>
            </div>
          </motion.div>
          <motion.div
            style={{...styles.totalCard, borderLeft: '3px solid #2ED573'}}
            whileHover={{ scale: 1.05 }}
          >
            <Activity size={20} color="#2ED573" />
            <div>
              <h4 style={styles.totalValue}>{totalProtein}g</h4>
              <p style={styles.totalLabel}>Total Protein</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Meals Grid */}
      <div style={styles.mealsGrid}>
        {meals.map((meal, index) => {
          const Icon = meal.icon;
          return (
            <motion.div
              key={meal.time}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, type: 'spring' }}
              whileHover={{
                y: -10,
                boxShadow: `0 20px 60px ${meal.color}40`,
              }}
              style={{
                ...styles.mealCard,
                borderTop: `4px solid ${meal.color}`,
              }}
            >
              {/* Meal Header */}
              <div style={styles.mealHeader}>
                <motion.div
                  style={{
                    ...styles.mealIcon,
                    background: `${meal.color}20`,
                  }}
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                  whileHover={{
                    rotate: 360,
                    transition: { duration: 0.6 },
                  }}
                >
                  <Icon size={24} color={meal.color} />
                </motion.div>
                <div style={styles.mealTitleSection}>
                  <h3 style={styles.mealTime}>{meal.time}</h3>
                  <div style={styles.timeRange}>
                    <Clock size={14} />
                    <span>{meal.timeRange}</span>
                  </div>
                </div>
              </div>

              {/* Items List */}
              <ul style={styles.itemsList}>
                {meal.items.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + i * 0.05 + 0.2 }}
                    style={styles.item}
                  >
                    <motion.span
                      style={{...styles.bullet, color: meal.color}}
                      animate={{
                        scale: [1, 1.3, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                    >
                      •
                    </motion.span>
                    {item}
                  </motion.li>
                ))}
              </ul>

              {/* Nutrition Info */}
              <div style={styles.nutritionInfo}>
                <motion.div
                  style={{
                    ...styles.nutritionBadge,
                    background: `${meal.color}20`,
                    color: meal.color,
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Flame size={16} />
                  <span>{meal.calories} cal</span>
                </motion.div>
                <motion.div
                  style={{
                    ...styles.nutritionBadge,
                    background: `${meal.color}20`,
                    color: meal.color,
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  <span>💪 {meal.protein}g protein</span>
                </motion.div>
              </div>

              {/* Glow Effect */}
              <motion.div
                style={{
                  ...styles.cardGlow,
                  background: `radial-gradient(circle at top, ${meal.color}20, transparent)`,
                }}
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        style={styles.tips}
      >
        <h3 style={styles.tipsTitle}>
          <span>💡</span> Nutrition Tips
        </h3>
        <div style={styles.tipsGrid}>
          {[
            { icon: '💧', text: 'Drink 8-10 glasses of water daily' },
            { icon: '🚫', text: 'Avoid processed foods and sugary drinks' },
            { icon: '🍖', text: 'Include protein in every meal' },
            { icon: '⏰', text: 'Eat your last meal 2-3 hours before bed' },
            { icon: '🥗', text: 'Fill half your plate with vegetables' },
            { icon: '📊', text: 'Track your portions and macros' },
          ].map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.1 }}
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
    textTransform: 'capitalize',
  },
  totals: {
    display: 'flex',
    gap: '16px',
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
  mealsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '24px',
    marginBottom: '40px',
  },
  mealCard: {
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
  mealHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    marginBottom: '20px',
  },
  mealIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  mealTitleSection: {
    flex: 1,
  },
  mealTime: {
    color: '#fff',
    margin: '0 0 8px 0',
  },
  timeRange: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: 'rgba(255, 255, 255, 0.5)',
  },
  itemsList: {
    listStyle: 'none',
    padding: 0,
    margin: '0 0 20px 0',
  },
  item: {
    color: 'rgba(255, 255, 255, 0.8)',
    padding: '8px 0',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  bullet: {
    display: 'inline-block',
  },
  nutritionInfo: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  nutritionBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    borderRadius: '10px',
  },
  cardGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    pointerEvents: 'none',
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