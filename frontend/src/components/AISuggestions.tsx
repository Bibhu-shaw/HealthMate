import { motion } from "framer-motion";
import { Brain, Hospital, Utensils, MapPin, Phone, Star, Clock, AlertCircle, Zap } from 'lucide-react';
import React from "react"; 

export default function AISuggestions() {
  const suggestions = [
    {
      type: 'dietitian',
      icon: Utensils,
      name: 'Dr. Sarah Johnson',
      specialty: 'Sports Nutrition Specialist',
      rating: 4.9,
      reviews: 328,
      distance: '2.3 km',
      available: 'Available Today',
      price: '$80/session',
      color: '#2ED573',
    },
    {
      type: 'dietitian',
      icon: Utensils,
      name: 'Dr. Michael Chen',
      specialty: 'Weight Management Expert',
      rating: 4.8,
      reviews: 256,
      distance: '3.1 km',
      available: 'Tomorrow 10 AM',
      price: '$75/session',
      color: '#2ED573',
    },
    {
      type: 'hospital',
      icon: Hospital,
      name: 'City Health Center',
      specialty: 'General & Sports Medicine',
      rating: 4.7,
      reviews: 892,
      distance: '1.8 km',
      available: '24/7 Emergency',
      price: 'Insurance Accepted',
      color: '#FF6B35',
    },
    {
      type: 'hospital',
      icon: Hospital,
      name: 'FitLife Medical Clinic',
      specialty: 'Sports Injuries & Rehabilitation',
      rating: 4.9,
      reviews: 645,
      distance: '4.2 km',
      available: 'Walk-in Available',
      price: 'Insurance Accepted',
      color: '#FF6B35',
    },
  ];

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
        <div style={styles.titleSection}>
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <Brain size={32} color="#8B5CF6" />
          </motion.div>
          <div>
            <h2 style={styles.title}>AI Recommendations</h2>
            <p style={styles.subtitle}>Personalized suggestions based on your profile</p>
          </div>
        </div>
        
        <motion.div
          style={styles.aiBadge}
          animate={{
            boxShadow: [
              '0 0 20px rgba(139, 92, 246, 0.3)',
              '0 0 30px rgba(139, 92, 246, 0.6)',
              '0 0 20px rgba(139, 92, 246, 0.3)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <Zap size={16} />
          <span>AI Powered</span>
        </motion.div>
      </motion.div>

      {/* Emergency Booking Card */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        whileHover={{ scale: 1.02 }}
        style={styles.emergencyCard}
      >
        <div style={styles.emergencyContent}>
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            <AlertCircle size={32} color="#FF6B35" />
          </motion.div>
          <div style={styles.emergencyText}>
            <h3 style={styles.emergencyTitle}>Not feeling well?</h3>
            <p style={styles.emergencySubtitle}>
              Get instant medical assistance with one-click emergency booking
            </p>
          </div>
        </div>
        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: '0 10px 30px rgba(255, 107, 53, 0.5)',
          }}
          whileTap={{ scale: 0.95 }}
          style={styles.emergencyBtn}
        >
          <Hospital size={20} />
          <span>Emergency Booking</span>
        </motion.button>
      </motion.div>

      {/* Suggestions Grid */}
      <div style={styles.suggestionsGrid}>
        {suggestions.map((suggestion, index) => {
          const Icon = suggestion.icon;
          const isDietitian = suggestion.type === 'dietitian';
          
          return (
            <motion.div
              key={suggestion.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
              whileHover={{
                y: -8,
                boxShadow: `0 20px 60px ${suggestion.color}40`,
              }}
              style={{
                ...styles.suggestionCard,
                borderLeft: `4px solid ${suggestion.color}`,
              }}
            >
              {/* AI Match Badge */}
              <motion.div
                style={styles.aiMatchBadge}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
              >
                <Brain size={14} />
                <span>AI Matched</span>
              </motion.div>

              {/* Card Header */}
              <div style={styles.cardHeader}>
                <motion.div
                  style={{
                    ...styles.suggestionIcon,
                    background: `${suggestion.color}20`,
                  }}
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                  whileHover={{
                    rotate: 360,
                    transition: { duration: 0.6 },
                  }}
                >
                  <Icon size={28} color={suggestion.color} />
                </motion.div>
                
                <div style={styles.cardInfo}>
                  <p style={styles.cardType}>
                    {isDietitian ? '🥗 Dietitian' : '🏥 Hospital'}
                  </p>
                  <h3 style={styles.cardName}>{suggestion.name}</h3>
                </div>
              </div>

              {/* Specialty */}
              <p style={styles.specialty}>{suggestion.specialty}</p>

              {/* Stats */}
              <div style={styles.stats}>
                <div style={styles.statItem}>
                  <Star size={16} color="#FF9F43" fill="#FF9F43" />
                  <span style={styles.rating}>{suggestion.rating}</span>
                  <span style={styles.reviews}>({suggestion.reviews})</span>
                </div>
                <div style={styles.statItem}>
                  <MapPin size={16} color="rgba(255, 255, 255, 0.5)" />
                  <span>{suggestion.distance}</span>
                </div>
              </div>

              {/* Availability */}
              <div style={styles.availability}>
                <Clock size={16} color={suggestion.color} />
                <span style={{ color: suggestion.color }}>{suggestion.available}</span>
              </div>

              {/* Price */}
              <p style={styles.price}>{suggestion.price}</p>

              {/* Actions */}
              <div style={styles.actions}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    ...styles.actionBtn,
                    background: `${suggestion.color}20`,
                    color: suggestion.color,
                    border: `1px solid ${suggestion.color}30`,
                  }}
                >
                  <Phone size={18} />
                  <span>Call Now</span>
                </motion.button>
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: `0 10px 30px ${suggestion.color}50`,
                  }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    ...styles.actionBtn,
                    background: suggestion.color,
                    color: '#fff',
                  }}
                >
                  <span>Book Appointment</span>
                </motion.button>
              </div>

              {/* Glow Effect */}
              <motion.div
                style={{
                  ...styles.cardGlow,
                  background: `radial-gradient(circle at top, ${suggestion.color}20, transparent)`,
                }}
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        style={styles.insights}
      >
        <h3 style={styles.insightsTitle}>
          <Brain size={24} color="#8B5CF6" />
          AI Insights
        </h3>
        <div style={styles.insightsGrid}>
          {[
            {
              icon: '🎯',
              title: 'Goal Progress',
              text: "You're 72% towards your weight loss goal. Keep up the great work!",
              color: '#2ED573',
            },
            {
              icon: '💡',
              title: 'Recommendation',
              text: 'Consider adding more protein to breakfast for better satiety.',
              color: '#FF9F43',
            },
            {
              icon: '📈',
              title: 'Improvement',
              text: 'Your workout consistency is up 23% this month!',
              color: '#26D0CE',
            },
            {
              icon: '⚠️',
              title: 'Health Check',
              text: 'Schedule a routine check-up - it\'s been 6 months.',
              color: '#FF6B35',
            },
          ].map((insight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              whileHover={{
                scale: 1.03,
                x: 5,
                boxShadow: `0 10px 30px ${insight.color}30`,
              }}
              style={{
                ...styles.insightCard,
                borderLeft: `3px solid ${insight.color}`,
              }}
            >
              <span style={styles.insightIcon}>{insight.icon}</span>
              <div style={styles.insightContent}>
                <h4 style={styles.insightTitle}>{insight.title}</h4>
                <p style={styles.insightText}>{insight.text}</p>
              </div>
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
  titleSection: {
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
  aiBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 20px',
    background: 'rgba(139, 92, 246, 0.2)',
    border: '1px solid rgba(139, 92, 246, 0.4)',
    borderRadius: '12px',
    color: '#8B5CF6',
  },
  emergencyCard: {
    background: 'rgba(255, 107, 53, 0.1)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 107, 53, 0.3)',
    borderRadius: '20px',
    padding: '28px',
    marginBottom: '32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '24px',
    flexWrap: 'wrap',
    cursor: 'pointer',
  },
  emergencyContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    flex: 1,
  },
  emergencyText: {
  },
  emergencyTitle: {
    color: '#fff',
    margin: '0 0 8px 0',
  },
  emergencySubtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    margin: 0,
  },
  emergencyBtn: {
    padding: '14px 28px',
    background: '#FF6B35',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    whiteSpace: 'nowrap',
  },
  suggestionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '24px',
    marginBottom: '40px',
  },
  suggestionCard: {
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
  aiMatchBadge: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    padding: '6px 12px',
    background: 'rgba(139, 92, 246, 0.2)',
    border: '1px solid rgba(139, 92, 246, 0.4)',
    borderRadius: '10px',
    color: '#8B5CF6',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    marginBottom: '16px',
  },
  suggestionIcon: {
    width: '60px',
    height: '60px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  cardInfo: {
    flex: 1,
  },
  cardType: {
    color: 'rgba(255, 255, 255, 0.5)',
    margin: '0 0 4px 0',
  },
  cardName: {
    color: '#fff',
    margin: 0,
  },
  specialty: {
    color: 'rgba(255, 255, 255, 0.7)',
    margin: '0 0 16px 0',
  },
  stats: {
    display: 'flex',
    gap: '16px',
    marginBottom: '12px',
    flexWrap: 'wrap',
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  rating: {
    color: '#fff',
  },
  reviews: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  availability: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
  },
  price: {
    color: 'rgba(255, 255, 255, 0.6)',
    margin: '0 0 20px 0',
  },
  actions: {
    display: 'flex',
    gap: '12px',
  },
  actionBtn: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'all 0.3s ease',
  },
  cardGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    pointerEvents: 'none',
  },
  insights: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  insightsTitle: {
    color: '#fff',
    marginTop: 0,
    marginBottom: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  insightsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '16px',
  },
  insightCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    padding: '20px',
    borderRadius: '14px',
    display: 'flex',
    gap: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  insightIcon: {
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    color: '#fff',
    margin: '0 0 8px 0',
  },
  insightText: {
    color: 'rgba(255, 255, 255, 0.7)',
    margin: 0,
  },
};
