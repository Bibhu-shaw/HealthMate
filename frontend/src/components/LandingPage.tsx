import { motion } from "framer-motion";
import { Dumbbell, Heart, TrendingUp, Users, Zap, Activity, ArrowRight, CheckCircle } from 'lucide-react';
import React from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export default function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  const features = [
    {
      icon: Activity,
      title: 'AI-Powered Analysis',
      description: 'Upload your photo and get personalized fitness insights using advanced AI technology'
    },
    {
      icon: Dumbbell,
      title: 'Custom Workout Plans',
      description: 'Receive tailored exercise routines designed specifically for your fitness goals'
    },
    {
      icon: Heart,
      title: 'Personalized Diet',
      description: 'Get nutrition plans customized to help you achieve your weight goals faster'
    },
    {
      icon: Users,
      title: 'Expert Dietitians',
      description: 'Connect with professional dietitians and nutritionists near you'
    },
    {
      icon: TrendingUp,
      title: 'Track Progress',
      description: 'Monitor your fitness journey with detailed analytics and progress tracking'
    },
    {
      icon: Zap,
      title: 'Emergency Support',
      description: 'Premium users get instant access to nearby hospitals for health emergencies'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #F8FFF4 0%, #E0F7E9 50%, #C6F3E6 100%)',
      }}
    >

      {/* Subtle animated orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 198, 154, 0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <motion.div
          animate={{
            x: [0, -30, 0],
            y: [0, 40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 209, 102, 0.18) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="relative z-10 flex justify-between items-center px-8 py-6"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #00A676 0%, #00C49A 100%)',
              boxShadow: '0 4px 16px rgba(0, 166, 118, 0.3)'
            }}
          >
            <Heart className="w-6 h-6 text-white" fill="white" />
          </div>
          <span className="text-2xl text-[#2F4F4F]">HealthMate</span>
        </div>
        <button
          onClick={onLogin}
          className="px-6 py-2.5 rounded-xl text-[#00A676] border-2 border-[#00A676] hover:bg-[#00A676] hover:text-white transition-all duration-300"
        >
          Login
        </button>
      </motion.header>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-12">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-7xl mb-4" style={{ color: '#2F4F4F' }}>
            Transform Your Body
          </h1>
          <p className="text-xl md:text-2xl text-[#2F4F4F]/80 mb-8 max-w-3xl mx-auto">
            AI-powered fitness coaching with personalized workout plans, diet recommendations, and expert guidance
          </p>
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 12px 32px rgba(0, 166, 118, 0.3)' }}
            whileTap={{ scale: 0.98 }}
            onClick={onGetStarted}
            className="px-12 py-4 rounded-xl text-white text-lg transition-all duration-300 inline-flex items-center gap-3"
            style={{
              background: 'linear-gradient(135deg, #FFD166 0%, #FFB703 100%)',
              boxShadow: '0 8px 24px rgba(255, 209, 102, 0.4)',
            }}
          >
            Get Started Free
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.08, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="p-8 rounded-2xl border border-[#00A676]/20 transition-all duration-300"
              style={{
                background: 'rgba(255, 255, 255, 0.8)',
                boxShadow: '0 4px 16px rgba(0, 166, 118, 0.1)',
              }}
            >
              <div
                className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center"
                style={{
                  background: index % 2 === 0 
                    ? 'linear-gradient(135deg, #00A676 0%, #00C49A 100%)'
                    : 'linear-gradient(135deg, #FFD166 0%, #FFB703 100%)',
                  boxShadow: index % 2 === 0 
                    ? '0 4px 16px rgba(0, 166, 118, 0.3)'
                    : '0 4px 16px rgba(255, 209, 102, 0.3)',
                }}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl text-[#2F4F4F] mb-3">{feature.title}</h3>
              <p className="text-[#2F4F4F]/70">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-center"
        >
          {[
            { number: '50K+', label: 'Active Users' },
            { number: '95%', label: 'Success Rate' },
            { number: '24/7', label: 'Support' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-2xl"
              style={{
                background: 'rgba(255, 255, 255, 0.8)',
                border: '1px solid rgba(0, 166, 118, 0.2)',
              }}
            >
              <div className="text-5xl mb-2" style={{ color: '#00A676' }}>{stat.number}</div>
              <div className="text-[#2F4F4F]/70">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-20 p-12 rounded-3xl text-center"
          style={{
            background: 'linear-gradient(135deg, #00A676 0%, #00C49A 100%)',
            boxShadow: '0 12px 32px rgba(0, 166, 118, 0.3)',
          }}
        >
          <h2 className="text-4xl text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-white/90 mb-8 text-lg">Join thousands of users achieving their fitness goals</p>
          <div className="flex justify-center gap-4 flex-wrap">
            {[
              'AI-Powered Plans',
              'Expert Support',
              'Track Progress',
              'Premium Features'
            ].map((benefit, index) => (
              <div key={index} className="flex items-center gap-2 text-white">
                <CheckCircle size={20} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
