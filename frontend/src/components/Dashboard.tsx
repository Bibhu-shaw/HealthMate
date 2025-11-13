import { useState } from 'react';
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LogOut, Crown, Camera, Target, TrendingUp, Heart, Dumbbell, 
  Calendar, Bell, Settings, Sun, Moon, Award, Zap, User, Lock, 
  HelpCircle, Mail, Shield, Check, X
} from 'lucide-react';
import PhotoUpload from './PhotoUpload';
import DietPlan from './DietPlan';
import ExercisePlan from './ExercisePlan';
import Dietitians from './Dietitians';
import ProgressTracking from './ProgressTracking';

interface DashboardProps {
  user: any;
  userPhoto: string | null;
  isPremium: boolean;
  onLogout: () => void;
  onSubscribe: () => void;
}

export default function Dashboard({ user, userPhoto, isPremium, onLogout, onSubscribe }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const isDark = theme === 'dark';
  const userName = user?.name || 'User';
  const userGoal = user?.goal || 'not_set';

  const themes = {
    dark: {
      bg: 'linear-gradient(135deg, #0B0C10 0%, #1F2833 50%, #0B0C10 100%)',
      cardBg: 'rgba(31, 40, 51, 0.8)',
      textPrimary: '#EAF4F4',
      textSecondary: 'rgba(234, 244, 244, 0.7)',
      border: 'rgba(0, 255, 157, 0.15)',
      accentPrimary: '#00FF9D',
      accentSecondary: '#FFB703',
      orbGlow1: 'rgba(0, 255, 157, 0.2)',
      orbGlow2: 'rgba(255, 183, 3, 0.15)',
    },
    light: {
      bg: 'linear-gradient(135deg, #F8FFF4 0%, #E0F7E9 50%, #C6F3E6 100%)',
      cardBg: 'rgba(255, 255, 255, 0.9)',
      textPrimary: '#2F4F4F',
      textSecondary: 'rgba(47, 79, 79, 0.7)',
      border: 'rgba(0, 166, 118, 0.2)',
      accentPrimary: '#00A676',
      accentSecondary: '#FFD166',
      orbGlow1: 'rgba(0, 198, 154, 0.25)',
      orbGlow2: 'rgba(255, 209, 102, 0.2)',
    }
  };

  const currentTheme = themes[theme];

  // Notification data
  const notifications = [
    { id: 1, title: 'Workout Completed!', message: 'Great job! You completed your morning workout.', time: '5 min ago', unread: true },
    { id: 2, title: 'Diet Plan Updated', message: 'Your personalized diet plan has been refreshed.', time: '2 hours ago', unread: true },
    { id: 3, title: 'Weekly Progress', message: 'You\'ve lost 0.5kg this week! Keep going!', time: '1 day ago', unread: true },
    { id: 4, title: 'New Dietitian Available', message: 'Dr. Sarah Johnson is now available in your area.', time: '2 days ago', unread: false },
  ];

  // Settings options
  const settingsOptions = [
    { 
      id: 'profile', 
      icon: User, 
      label: 'Edit Profile', 
      action: () => { alert('Profile settings coming soon!'); setShowSettings(false); } 
    },
    { 
      id: 'privacy', 
      icon: Shield, 
      label: 'Privacy & Security', 
      action: () => { alert('Privacy settings updated!'); setShowSettings(false); } 
    },
    { 
      id: 'notifications', 
      icon: Bell, 
      label: 'Notification Settings', 
      action: () => { alert('Notification preferences saved!'); setShowSettings(false); } 
    },
    { 
      id: 'help', 
      icon: HelpCircle, 
      label: 'Help & Support', 
      action: () => { alert('Opening help center...'); setShowSettings(false); } 
    },
    { 
      id: 'feedback', 
      icon: Mail, 
      label: 'Send Feedback', 
      action: () => { alert('Feedback form opened!'); setShowSettings(false); } 
    },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Target },
    { id: 'upload', label: 'Photo Upload', icon: Camera },
    { id: 'diet', label: 'Diet Plan', icon: Heart },
    { id: 'exercise', label: 'Exercise', icon: Dumbbell },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'dietitians', label: 'Find Dietitians', icon: Award },
  ];

  return (
    <div style={{ ...styles.container, background: currentTheme.bg }}>
      {/* Animated Background */}
      <div style={styles.bgOrbs}>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            ...styles.orb1,
            background: `radial-gradient(circle, ${currentTheme.orbGlow1} 0%, transparent 70%)`,
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          style={{
            ...styles.orb2,
            background: `radial-gradient(circle, ${currentTheme.orbGlow2} 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* Top Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          ...styles.header,
          background: isDark ? 'rgba(26, 26, 26, 0.95)' : 'rgba(255, 255, 255, 0.95)',
          borderBottom: `1px solid ${currentTheme.border}`,
        }}
      >
        <div style={styles.headerLeft}>
          <motion.div
            whileHover={{ scale: 1.05, rotate: 360 }}
            transition={{ duration: 0.6 }}
            style={styles.logo}
          >
            <Heart className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <h2 style={{ ...styles.appName, color: currentTheme.textPrimary }}>HealthMate</h2>
            <p style={{ ...styles.welcomeText, color: currentTheme.textSecondary }}>
              Welcome back, {userName}!
            </p>
          </div>
        </div>

        <div style={styles.headerRight}>
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            style={{
              ...styles.iconBtn,
              background: currentTheme.cardBg,
              border: `1px solid ${currentTheme.border}`,
            }}
          >
            {isDark ? <Sun size={20} color="#A4DE02" /> : <Moon size={20} color="#556B2F" />}
          </motion.button>

          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              ...styles.iconBtn,
              background: currentTheme.cardBg,
              border: `1px solid ${currentTheme.border}`,
            }}
          >
            <Bell size={20} color={isDark ? '#fff' : '#1a1a1a'} />
            <span style={styles.notifBadge}>3</span>
          </motion.button>

          {/* Settings */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSettings(!showSettings)}
            style={{
              ...styles.iconBtn,
              background: currentTheme.cardBg,
              border: `1px solid ${currentTheme.border}`,
            }}
          >
            <Settings size={20} color={isDark ? '#fff' : '#1a1a1a'} />
          </motion.button>

          {/* Premium Badge or Upgrade */}
          {isPremium ? (
            <div style={styles.premiumBadge}>
              <Crown size={16} />
              <span>Premium</span>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onSubscribe}
              style={styles.upgradeBtn}
            >
              <Crown size={18} />
              <span>Upgrade</span>
            </motion.button>
          )}

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogout}
            style={{
              ...styles.logoutBtn,
              background: currentTheme.cardBg,
              border: `1px solid ${currentTheme.border}`,
              color: currentTheme.textPrimary,
            }}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </motion.button>
        </div>
      </motion.header>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          style={{
            ...styles.sidebar,
            background: currentTheme.cardBg,
            border: `1px solid ${currentTheme.border}`,
          }}
        >
          {/* User Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            style={{
              ...styles.userCard,
              background: 'linear-gradient(135deg, #A4DE02 0%, #556B2F 100%)',
            }}
          >
            <div style={styles.userAvatar}>
              {userName ? userName.charAt(0).toUpperCase() : 'U'}
            </div>
            <h3 style={styles.userName}>{userName || 'User'}</h3>
            <p style={styles.userGoal}>Goal: {userGoal ? userGoal.replace('_', ' ') : 'Not set'}</p>
          </motion.div>

          {/* Navigation Tabs */}
          <nav style={styles.nav}>
            {tabs.map((tab, index) => (
              <motion.button
                key={tab.id}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  ...styles.navBtn,
                  background: activeTab === tab.id
                    ? 'linear-gradient(135deg, #A4DE02 0%, #556B2F 100%)'
                    : 'transparent',
                  color: activeTab === tab.id ? '#fff' : currentTheme.textPrimary,
                  border: activeTab === tab.id ? 'none' : `1px solid ${currentTheme.border}`,
                }}
              >
                <tab.icon size={20} />
                <span>{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    style={styles.activeIndicator}
                  />
                )}
              </motion.button>
            ))}
          </nav>
        </motion.aside>

        {/* Content Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.contentArea}
        >
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Stats Cards */}
                <div style={styles.statsGrid}>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    style={{
                      ...styles.statCard,
                      background: currentTheme.cardBg,
                      border: `1px solid ${currentTheme.border}`,
                    }}
                  >
                    <div style={{...styles.statIcon, background: 'linear-gradient(135deg, #A4DE02, #8BC600)'}}>
                      <Zap size={24} color="#fff" />
                    </div>
                    <div>
                      <p style={{ ...styles.statLabel, color: currentTheme.textSecondary }}>Daily Calories</p>
                      <h3 style={{ ...styles.statValue, color: currentTheme.textPrimary }}>2,020</h3>
                      <p style={{ ...styles.statChange, color: '#A4DE02' }}>↑ 150 from yesterday</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    style={{
                      ...styles.statCard,
                      background: currentTheme.cardBg,
                      border: `1px solid ${currentTheme.border}`,
                    }}
                  >
                    <div style={{...styles.statIcon, background: 'linear-gradient(135deg, #556B2F, #6B8E3A)'}}>
                      <Dumbbell size={24} color="#fff" />
                    </div>
                    <div>
                      <p style={{ ...styles.statLabel, color: currentTheme.textSecondary }}>Workouts This Week</p>
                      <h3 style={{ ...styles.statValue, color: currentTheme.textPrimary }}>5/7</h3>
                      <p style={{ ...styles.statChange, color: '#A4DE02' }}>71% completion rate</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    style={{
                      ...styles.statCard,
                      background: currentTheme.cardBg,
                      border: `1px solid ${currentTheme.border}`,
                    }}
                  >
                    <div style={{...styles.statIcon, background: 'linear-gradient(135deg, #A4DE02, #556B2F)'}}>
                      <TrendingUp size={24} color="#fff" />
                    </div>
                    <div>
                      <p style={{ ...styles.statLabel, color: currentTheme.textSecondary }}>Weight Progress</p>
                      <h3 style={{ ...styles.statValue, color: currentTheme.textPrimary }}>-3.5 kg</h3>
                      <p style={{ ...styles.statChange, color: '#A4DE02' }}>On track to goal!</p>
                    </div>
                  </motion.div>
                </div>

                {/* Quick Actions */}
                <div style={styles.quickActions}>
                  <h3 style={{ ...styles.sectionTitle, color: currentTheme.textPrimary }}>Quick Actions</h3>
                  <div style={styles.actionsGrid}>
                    {[
                      { label: 'Log Meal', icon: Heart, color: '#A4DE02', action: () => setActiveTab('diet') },
                      { label: 'Start Workout', icon: Dumbbell, color: '#556B2F', action: () => setActiveTab('exercise') },
                      { label: 'Track Progress', icon: TrendingUp, color: '#8BC600', action: () => setActiveTab('progress') },
                      { label: 'Upload Photo', icon: Camera, color: '#6B8E3A', action: () => setActiveTab('upload') },
                    ].map((action, index) => (
                      <motion.button
                        key={index}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={action.action}
                        style={{
                          ...styles.actionCard,
                          background: currentTheme.cardBg,
                          border: `1px solid ${currentTheme.border}`,
                        }}
                      >
                        <div style={{ ...styles.actionIcon, background: action.color }}>
                          <action.icon size={24} color="#fff" />
                        </div>
                        <span style={{ color: currentTheme.textPrimary }}>{action.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

{activeTab === 'upload' && (
  <motion.div
    key="upload"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
  >
    <PhotoUpload
      user={user}
      onPhotoUpload={(photo) => {
        console.log('Photo uploaded:', photo);
        // You can update the user photo state here if needed
      }}
      onSkip={() => {
        console.log('Photo upload skipped');
      }}
    />
  </motion.div>
)}
            {activeTab === 'diet' && (
              <motion.div
                key="diet"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <DietPlan />
              </motion.div>
            )}

            {activeTab === 'exercise' && (
              <motion.div
                key="exercise"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <ExercisePlan />
              </motion.div>
            )}

            {activeTab === 'progress' && (
              <motion.div
                key="progress"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <ProgressTracking />
              </motion.div>
            )}

            {activeTab === 'dietitians' && (
              <motion.div
                key="dietitians"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Dietitians isPremium={isPremium} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Notifications Panel */}
      {showNotifications && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          style={{
            ...styles.notificationsPanel,
            background: currentTheme.cardBg,
            border: `1px solid ${currentTheme.border}`,
          }}
        >
          <div style={styles.notificationsHeader}>
            <h3 style={{ ...styles.sectionTitle, color: currentTheme.textPrimary }}>Notifications</h3>
            <button
              onClick={() => setShowNotifications(false)}
              style={{
                ...styles.closeBtn,
                color: currentTheme.textPrimary,
              }}
            >
              <X size={20} />
            </button>
          </div>
          <div style={styles.notificationsList}>
            {notifications.map((notif) => (
              <div
                key={notif.id}
                style={{
                  ...styles.notificationItem,
                  borderLeft: notif.unread ? `4px solid ${currentTheme.accentPrimary}` : 'none',
                }}
              >
                <div style={styles.notificationIcon}>
                  <Bell size={20} color={notif.unread ? currentTheme.accentPrimary : currentTheme.textPrimary} />
                </div>
                <div style={styles.notificationContent}>
                  <h4 style={{ ...styles.notificationTitle, color: currentTheme.textPrimary }}>{notif.title}</h4>
                  <p style={{ ...styles.notificationMessage, color: currentTheme.textSecondary }}>{notif.message}</p>
                  <p style={{ ...styles.notificationTime, color: currentTheme.textSecondary }}>{notif.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Settings Panel */}
      {showSettings && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          style={{
            ...styles.settingsPanel,
            background: currentTheme.cardBg,
            border: `1px solid ${currentTheme.border}`,
          }}
        >
          <div style={styles.settingsHeader}>
            <h3 style={{ ...styles.sectionTitle, color: currentTheme.textPrimary }}>Settings</h3>
            <button
              onClick={() => setShowSettings(false)}
              style={{
                ...styles.closeBtn,
                color: currentTheme.textPrimary,
              }}
            >
              <X size={20} />
            </button>
          </div>
          <div style={styles.settingsList}>
            {settingsOptions.map((option) => (
              <div
                key={option.id}
                style={{
                  ...styles.settingsItem,
                }}
              >
                <div style={styles.settingsIcon}>
                  <option.icon size={20} color={currentTheme.textPrimary} />
                </div>
                <div style={styles.settingsContent}>
                  <h4 style={{ ...styles.settingsTitle, color: currentTheme.textPrimary }}>{option.label}</h4>
                  <button
                    onClick={option.action}
                    style={{
                      ...styles.settingsAction,
                      background: currentTheme.accentPrimary,
                      color: '#fff',
                    }}
                  >
                    <Check size={16} />
                    <span>Apply</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden',
  },
  bgOrbs: {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
    zIndex: 0,
  },
  orb1: {
    position: 'absolute',
    top: '10%',
    right: '10%',
    width: '600px',
    height: '600px',
    borderRadius: '50%',
    filter: 'blur(80px)',
  },
  orb2: {
    position: 'absolute',
    bottom: '10%',
    left: '10%',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    filter: 'blur(80px)',
  },
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    backdropFilter: 'blur(20px)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  logo: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #A4DE02 0%, #556B2F 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 24px rgba(164, 222, 2, 0.4)',
  },
  appName: {
    margin: 0,
  },
  welcomeText: {
    margin: 0,
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  iconBtn: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    position: 'relative',
    backdropFilter: 'blur(10px)',
  },
  notifBadge: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    background: '#A4DE02',
    color: '#fff',
    fontSize: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  upgradeBtn: {
    padding: '10px 20px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #A4DE02 0%, #556B2F 100%)',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  premiumBadge: {
    padding: '10px 20px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #A4DE02 0%, #556B2F 100%)',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  logoutBtn: {
    padding: '10px 20px',
    borderRadius: '10px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  mainContent: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    gap: '24px',
    padding: '24px',
    maxWidth: '1600px',
    margin: '0 auto',
  },
  sidebar: {
    width: '280px',
    height: 'fit-content',
    borderRadius: '24px',
    padding: '24px',
    backdropFilter: 'blur(20px)',
    position: 'sticky',
    top: '120px',
  },
  userCard: {
    padding: '24px',
    borderRadius: '16px',
    textAlign: 'center',
    marginBottom: '24px',
    color: '#fff',
  },
  userAvatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    margin: '0 auto 12px',
    border: '3px solid rgba(255, 255, 255, 0.3)',
  },
  userName: {
    margin: '0 0 4px 0',
  },
  userGoal: {
    margin: 0,
    opacity: 0.9,
    textTransform: 'capitalize',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  navBtn: {
    padding: '12px 16px',
    borderRadius: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    transition: 'all 0.3s ease',
    position: 'relative',
    textAlign: 'left',
  },
  activeIndicator: {
    position: 'absolute',
    right: '12px',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#fff',
  },
  contentArea: {
    flex: 1,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
    marginBottom: '32px',
  },
  statCard: {
    padding: '24px',
    borderRadius: '20px',
    backdropFilter: 'blur(20px)',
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
  statLabel: {
    margin: '0 0 4px 0',
  },
  statValue: {
    margin: '0 0 4px 0',
  },
  statChange: {
    margin: 0,
  },
  quickActions: {
    marginBottom: '32px',
  },
  sectionTitle: {
    marginBottom: '16px',
  },
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
  },
  actionCard: {
    padding: '24px',
    borderRadius: '16px',
    backdropFilter: 'blur(20px)',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    textAlign: 'center',
  },
  actionIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationsPanel: {
    position: 'absolute',
    top: '120px',
    right: '24px',
    width: '320px',
    borderRadius: '24px',
    padding: '24px',
    backdropFilter: 'blur(20px)',
    zIndex: 101,
  },
  notificationsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  notificationsList: {
    maxHeight: '400px',
    overflowY: 'auto',
  },
  notificationItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '12px 0',
    borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
  },
  notificationIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    margin: '0 0 4px 0',
  },
  notificationMessage: {
    margin: '0 0 4px 0',
  },
  notificationTime: {
    margin: 0,
  },
  settingsPanel: {
    position: 'absolute',
    top: '120px',
    right: '24px',
    width: '320px',
    borderRadius: '24px',
    padding: '24px',
    backdropFilter: 'blur(20px)',
    zIndex: 101,
  },
  settingsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  settingsList: {
    maxHeight: '400px',
    overflowY: 'auto',
  },
  settingsItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '12px 0',
    borderBottom: '1px solid rgba(0, 0, 0, 0.1)',
  },
  settingsIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsContent: {
    flex: 1,
  },
  settingsTitle: {
    margin: '0 0 4px 0',
  },
  settingsAction: {
    padding: '8px 16px',
    borderRadius: '10px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  closeBtn: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    position: 'relative',
    backdropFilter: 'blur(10px)',
  },
};