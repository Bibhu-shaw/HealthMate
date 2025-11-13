import { motion } from "framer-motion";
import { MapPin, Star, Phone, Mail, Crown, Calendar } from 'lucide-react';
import React from "react"; 

interface DietitiansProps {
  isPremium: boolean;
}

export default function Dietitians({ isPremium }: DietitiansProps) {
  const dietitians = [
    {
      name: 'Dr. Sarah Johnson',
      specialty: 'Weight Management',
      rating: 4.9,
      reviews: 230,
      distance: '2.5 km',
      experience: '12 years',
      phone: '+1 (555) 123-4567',
      email: 'sarah.j@healthmate.com',
      image: '👩‍⚕️',
      premium: false,
    },
    {
      name: 'Dr. Michael Chen',
      specialty: 'Sports Nutrition',
      rating: 4.8,
      reviews: 180,
      distance: '3.2 km',
      experience: '10 years',
      phone: '+1 (555) 234-5678',
      email: 'michael.c@healthmate.com',
      image: '👨‍⚕️',
      premium: false,
    },
    {
      name: 'Dr. Emily Roberts',
      specialty: 'Clinical Nutrition',
      rating: 5.0,
      reviews: 310,
      distance: '1.8 km',
      experience: '15 years',
      phone: '+1 (555) 345-6789',
      email: 'emily.r@healthmate.com',
      image: '👩‍⚕️',
      premium: true,
    },
    {
      name: 'Dr. James Wilson',
      specialty: 'Metabolic Health',
      rating: 4.7,
      reviews: 150,
      distance: '4.1 km',
      experience: '8 years',
      phone: '+1 (555) 456-7890',
      email: 'james.w@healthmate.com',
      image: '👨‍⚕️',
      premium: true,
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
          <h2 style={styles.title}>Find Dietitians Near You</h2>
          <p style={styles.subtitle}>Connect with certified nutrition experts</p>
        </div>
      </motion.div>

      {/* Premium Notice */}
      {!isPremium && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={styles.premiumNotice}
        >
          <Crown size={24} color="#A4DE02" />
          <div>
            <h3 style={styles.noticeTitle}>Upgrade to Premium</h3>
            <p style={styles.noticeText}>
              Get unlimited access to all dietitians and one-click hospital booking
            </p>
          </div>
        </motion.div>
      )}

      {/* Dietitians Grid */}
      <div style={styles.dietitiansGrid}>
        {dietitians.map((dietitian, index) => {
          const isLocked = dietitian.premium && !isPremium;
          
          return (
            <motion.div
              key={index}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={!isLocked ? { y: -8, scale: 1.02 } : {}}
              style={{
                ...styles.dietitianCard,
                opacity: isLocked ? 0.6 : 1,
                cursor: isLocked ? 'not-allowed' : 'pointer',
              }}
            >
              {/* Premium Badge */}
              {dietitian.premium && (
                <div style={styles.premiumBadge}>
                  <Crown size={14} />
                  <span>Premium</span>
                </div>
              )}

              {/* Lock Overlay */}
              {isLocked && (
                <div style={styles.lockOverlay}>
                  <Crown size={40} color="#A4DE02" />
                  <p style={styles.lockText}>Premium Only</p>
                </div>
              )}

              {/* Avatar */}
              <div style={styles.avatar}>
                <span style={styles.avatarEmoji}>{dietitian.image}</span>
              </div>

              {/* Info */}
              <h3 style={styles.dietitianName}>{dietitian.name}</h3>
              <p style={styles.specialty}>{dietitian.specialty}</p>

              {/* Rating */}
              <div style={styles.rating}>
                <Star size={16} color="#FFD700" fill="#FFD700" />
                <span style={styles.ratingText}>
                  {dietitian.rating} ({dietitian.reviews} reviews)
                </span>
              </div>

              {/* Details */}
              <div style={styles.details}>
                <div style={styles.detail}>
                  <MapPin size={16} color="#A4DE02" />
                  <span>{dietitian.distance}</span>
                </div>
                <div style={styles.detail}>
                  <Calendar size={16} color="#556B2F" />
                  <span>{dietitian.experience} exp</span>
                </div>
              </div>

              {/* Contact Buttons */}
              {!isLocked && (
                <div style={styles.contactButtons}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={styles.contactBtn}
                  >
                    <Phone size={16} />
                    <span>Call</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={styles.contactBtn}
                  >
                    <Mail size={16} />
                    <span>Email</span>
                  </motion.button>
                </div>
              )}

              {/* Book Appointment */}
              {!isLocked && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={styles.bookBtn}
                >
                  Book Appointment
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </div>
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
  premiumNotice: {
    background: 'linear-gradient(135deg, rgba(164, 222, 2, 0.1) 0%, rgba(85, 107, 47, 0.1) 100%)',
    border: '1px solid rgba(164, 222, 2, 0.3)',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '32px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  noticeTitle: {
    color: '#fff',
    margin: '0 0 8px 0',
  },
  noticeText: {
    color: 'rgba(255, 255, 255, 0.7)',
    margin: 0,
  },
  dietitiansGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
  },
  dietitianCard: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
  },
  premiumBadge: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'linear-gradient(135deg, #A4DE02 0%, #556B2F 100%)',
    color: '#fff',
    padding: '6px 12px',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '12px',
  },
  lockOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(4px)',
    borderRadius: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  lockText: {
    color: '#fff',
    marginTop: '8px',
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #A4DE02 0%, #556B2F 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  avatarEmoji: {
    fontSize: '40px',
  },
  dietitianName: {
    color: '#fff',
    margin: '0 0 8px 0',
    textAlign: 'center',
  },
  specialty: {
    color: '#A4DE02',
    margin: '0 0 16px 0',
  },
  rating: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '16px',
  },
  ratingText: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  details: {
    display: 'flex',
    gap: '16px',
    marginBottom: '16px',
  },
  detail: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  contactButtons: {
    display: 'flex',
    gap: '12px',
    width: '100%',
    marginBottom: '12px',
  },
  contactBtn: {
    flex: 1,
    padding: '10px',
    borderRadius: '10px',
    background: 'rgba(164, 222, 2, 0.1)',
    border: '1px solid rgba(164, 222, 2, 0.3)',
    color: '#A4DE02',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  },
  bookBtn: {
    width: '100%',
    padding: '12px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #A4DE02 0%, #556B2F 100%)',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
  },
};
