import { useState, useRef } from 'react';
import { motion } from "framer-motion";
import React from 'react';
import { Camera, Upload, X, CheckCircle, Zap, TrendingUp } from 'lucide-react';

interface PhotoUploadProps {
  user: any;
  onPhotoUpload: (photoUrl: string) => void;
  onSkip: () => void;
}

export default function PhotoUpload({ user, onPhotoUpload, onSkip }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzed(true);
    }, 3000);
  };

  const handleContinue = () => {
    if (preview) {
      onPhotoUpload(preview);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={styles.container}
    >
      {/* Animated Background */}
      <div style={styles.animatedBg}>
        <div style={styles.gradientOrb1}></div>
        <div style={styles.gradientOrb2}></div>
        <div style={styles.gradientOrb3}></div>
      </div>

      {/* Floating Fitness Icons */}
      <div style={styles.floatingIcons}>
        {['💪', '🏃', '🥗', '⚡', '🎯', '🔥'].map((icon, i) => (
          <motion.div
            key={i}
            style={{
              ...styles.floatingIcon,
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 2) * 60}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            {icon}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.8, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: 'spring' }}
        style={styles.card}
      >
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={styles.header}
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            style={styles.cameraIcon}
          >
            <Camera size={40} />
          </motion.div>
          <h1 style={styles.title}>Upload Your Photo</h1>
          <p style={styles.subtitle}>
            Our AI will analyze your body composition and create a personalized fitness plan
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={styles.uploadArea}
        >
          {!preview ? (
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => fileInputRef.current?.click()}
              style={styles.uploadBox}
            >
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <Upload size={48} />
              </motion.div>
              <h3 style={styles.uploadTitle}>Click to Upload</h3>
              <p style={styles.uploadText}>or drag and drop your photo here</p>
              <p style={styles.uploadHint}>PNG, JPG up to 10MB</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                style={styles.hiddenInput}
              />
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={styles.previewContainer}
            >
              <motion.div
                style={styles.previewWrapper}
                whileHover={{ scale: 1.02 }}
              >
                <img src={preview} alt="Preview" style={styles.previewImage} />
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setPreview(null)}
                  style={styles.removeBtn}
                >
                  <X size={20} />
                </motion.button>
              </motion.div>

              {!analyzed && !isAnalyzing && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAnalyze}
                  style={styles.analyzeBtn}
                >
                  <Zap size={20} />
                  <span>Analyze with AI</span>
                </motion.button>
              )}

              {isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={styles.analyzingContainer}
                >
                  <motion.div
                    style={styles.spinner}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                  <p style={styles.analyzingText}>Analyzing your body composition...</p>
                  <div style={styles.progressBarContainer}>
                    <motion.div
                      style={styles.progressBar}
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3 }}
                    />
                  </div>
                </motion.div>
              )}

              {analyzed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={styles.resultsContainer}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    style={styles.successIcon}
                  >
                    <CheckCircle size={48} />
                  </motion.div>
                  <h3 style={styles.successTitle}>Analysis Complete!</h3>
                  
                  <div style={styles.statsGrid}>
                    {[
                      { label: 'Body Fat', value: '18%', icon: '📊' },
                      { label: 'Muscle Mass', value: 'Good', icon: '💪' },
                      { label: 'BMI', value: '23.5', icon: '⚖️' },
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        style={styles.statCard}
                      >
                        <span style={styles.statIcon}>{stat.icon}</span>
                        <span style={styles.statValue}>{stat.value}</span>
                        <span style={styles.statLabel}>{stat.label}</span>
                      </motion.div>
                    ))}
                  </div>

                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleContinue}
                    style={styles.continueBtn}
                  >
                    <TrendingUp size={20} />
                    <span>Continue to Dashboard</span>
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          onClick={onSkip}
          style={styles.skipBtn}
        >
          Skip for now
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)',
    position: 'relative',
    overflow: 'hidden',
    padding: '20px',
  },
  animatedBg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    zIndex: 0,
  },
  gradientOrb1: {
    position: 'absolute',
    top: '10%',
    right: '10%',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(255, 107, 53, 0.3) 0%, transparent 70%)',
    borderRadius: '50%',
    animation: 'float 20s ease-in-out infinite',
    filter: 'blur(60px)',
  },
  gradientOrb2: {
    position: 'absolute',
    bottom: '10%',
    left: '10%',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(46, 213, 115, 0.25) 0%, transparent 70%)',
    borderRadius: '50%',
    animation: 'float 25s ease-in-out infinite reverse',
    filter: 'blur(70px)',
  },
  gradientOrb3: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(255, 159, 67, 0.2) 0%, transparent 70%)',
    borderRadius: '50%',
    animation: 'breathe 8s ease-in-out infinite',
    filter: 'blur(80px)',
  },
  floatingIcons: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 0,
  },
  floatingIcon: {
    position: 'absolute',
    opacity: 0.15,
  },
  card: {
    background: 'rgba(26, 26, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '30px',
    padding: '48px',
    maxWidth: '600px',
    width: '100%',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    position: 'relative',
    zIndex: 1,
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  cameraIcon: {
    width: '80px',
    height: '80px',
    margin: '0 auto 24px',
    background: 'linear-gradient(135deg, #FF6B35 0%, #FF9F43 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    boxShadow: '0 10px 40px rgba(255, 107, 53, 0.4)',
  },
  title: {
    color: '#fff',
    marginBottom: '12px',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    margin: 0,
    lineHeight: '1.6',
  },
  uploadArea: {
    marginBottom: '32px',
  },
  uploadBox: {
    border: '2px dashed rgba(255, 107, 53, 0.3)',
    borderRadius: '20px',
    padding: '60px 40px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    background: 'rgba(255, 107, 53, 0.05)',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  uploadTitle: {
    color: '#FF6B35',
    margin: '20px 0 8px',
  },
  uploadText: {
    color: 'rgba(255, 255, 255, 0.5)',
    margin: '0 0 8px 0',
  },
  uploadHint: {
    color: 'rgba(255, 255, 255, 0.3)',
    margin: 0,
  },
  hiddenInput: {
    display: 'none',
  },
  previewContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  previewWrapper: {
    position: 'relative',
    borderRadius: '20px',
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: 'auto',
    maxHeight: '400px',
    objectFit: 'cover',
    borderRadius: '20px',
  },
  removeBtn: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  analyzeBtn: {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(135deg, #FF6B35 0%, #FF9F43 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '14px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 10px 30px rgba(255, 107, 53, 0.3)',
  },
  analyzingContainer: {
    textAlign: 'center',
    padding: '20px',
  },
  spinner: {
    width: '50px',
    height: '50px',
    margin: '0 auto 20px',
    border: '4px solid rgba(255, 107, 53, 0.2)',
    borderTop: '4px solid #FF6B35',
    borderRadius: '50%',
  },
  analyzingText: {
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '16px',
  },
  progressBarContainer: {
    width: '100%',
    height: '6px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg, #FF6B35, #FF9F43)',
    borderRadius: '10px',
  },
  resultsContainer: {
    textAlign: 'center',
  },
  successIcon: {
    color: '#2ED573',
    margin: '0 auto 16px',
  },
  successTitle: {
    color: '#fff',
    marginBottom: '24px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px',
    marginBottom: '24px',
  },
  statCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '20px 12px',
    borderRadius: '14px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  statIcon: {
  },
  statValue: {
    color: '#FF6B35',
  },
  statLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  continueBtn: {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(135deg, #2ED573 0%, #26D0CE 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '14px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 10px 30px rgba(46, 213, 115, 0.3)',
  },
  skipBtn: {
    width: '100%',
    padding: '14px',
    background: 'transparent',
    color: 'rgba(255, 255, 255, 0.5)',
    border: 'none',
    cursor: 'pointer',
  },
};
