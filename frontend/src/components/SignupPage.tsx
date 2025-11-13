import { useState } from 'react';
import { motion } from "framer-motion";
import React from 'react';
import { Mail, Lock, User as UserIcon, Target, ArrowRight, Heart } from 'lucide-react';

interface SignupPageProps {
  onSignup: (name: string, email: string, password: string, goal: 'fat_loss' | 'weight_gain') => void;
  onSwitchToLogin: () => void;
}

export default function SignupPage({ onSignup, onSwitchToLogin }: SignupPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [goal, setGoal] = useState<'fat_loss' | 'weight_gain'>('fat_loss');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup(name, email, password, goal);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: 'linear-gradient(135deg, #F8FFF4 0%, #E0F7E9 50%, #C6F3E6 100%)',
      }}
    >
      {/* Subtle background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 right-0 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 198, 154, 0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-0 left-0 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 209, 102, 0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Signup Card */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div
          className="p-10 rounded-3xl border border-[#00A676]/20"
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            boxShadow: '0 8px 32px rgba(0, 166, 118, 0.15)',
          }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #00A676 0%, #00C49A 100%)',
                boxShadow: '0 4px 16px rgba(0, 166, 118, 0.3)',
              }}
            >
              <Heart className="w-8 h-8 text-white" fill="white" />
            </div>
          </div>

          <h2 className="text-3xl text-center mb-2" style={{ color: '#2F4F4F' }}>
            Start Your Journey
          </h2>
          <p className="text-center mb-8" style={{ color: 'rgba(47, 79, 79, 0.7)' }}>
            Create your account and achieve your goals
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-2" style={{ color: '#2F4F4F' }}>
                Full Name
              </label>
              <div className="relative">
                <UserIcon
                  className="absolute left-4 top-1/2 transform -translate-y-1/2"
                  size={20}
                  color="#00A676"
                />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="John Doe"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-[#00A676]/20 focus:border-[#00A676] outline-none transition-all"
                  style={{
                    background: 'rgba(248, 255, 244, 0.5)',
                    color: '#2F4F4F',
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block mb-2" style={{ color: '#2F4F4F' }}>
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 transform -translate-y-1/2"
                  size={20}
                  color="#00A676"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-[#00A676]/20 focus:border-[#00A676] outline-none transition-all"
                  style={{
                    background: 'rgba(248, 255, 244, 0.5)',
                    color: '#2F4F4F',
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block mb-2" style={{ color: '#2F4F4F' }}>
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 transform -translate-y-1/2"
                  size={20}
                  color="#00A676"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-[#00A676]/20 focus:border-[#00A676] outline-none transition-all"
                  style={{
                    background: 'rgba(248, 255, 244, 0.5)',
                    color: '#2F4F4F',
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block mb-3" style={{ color: '#2F4F4F' }}>
                <Target size={20} className="inline mr-2" color="#00A676" />
                Your Fitness Goal
              </label>
              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setGoal('fat_loss')}
                  className="p-4 rounded-xl border-2 transition-all"
                  style={{
                    background: goal === 'fat_loss' 
                      ? 'linear-gradient(135deg, #00A676 0%, #00C49A 100%)' 
                      : 'rgba(248, 255, 244, 0.5)',
                    borderColor: goal === 'fat_loss' ? '#00A676' : 'rgba(0, 166, 118, 0.2)',
                    color: goal === 'fat_loss' ? '#fff' : '#2F4F4F',
                  }}
                >
                  <div className="text-2xl mb-1">🔥</div>
                  <div>Fat Loss</div>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setGoal('weight_gain')}
                  className="p-4 rounded-xl border-2 transition-all"
                  style={{
                    background: goal === 'weight_gain' 
                      ? 'linear-gradient(135deg, #00A676 0%, #00C49A 100%)' 
                      : 'rgba(248, 255, 244, 0.5)',
                    borderColor: goal === 'weight_gain' ? '#00A676' : 'rgba(0, 166, 118, 0.2)',
                    color: goal === 'weight_gain' ? '#fff' : '#2F4F4F',
                  }}
                >
                  <div className="text-2xl mb-1">💪</div>
                  <div>Weight Gain</div>
                </motion.button>
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(255, 209, 102, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl text-white flex items-center justify-center gap-2 transition-all"
              style={{
                background: 'linear-gradient(135deg, #FFD166 0%, #FFB703 100%)',
              }}
            >
              Create Account
              <ArrowRight size={20} />
            </motion.button>
          </form>

          <p className="text-center mt-8" style={{ color: 'rgba(47, 79, 79, 0.7)' }}>
            Already have an account?{' '}
            <button
              onClick={onSwitchToLogin}
              className="hover:underline"
              style={{ color: '#00A676' }}
            >
              Login
            </button>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
