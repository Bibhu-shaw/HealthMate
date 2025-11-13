import { useState } from 'react';
import { motion } from "framer-motion";
import React from 'react';
import { Mail, Lock, ArrowRight, Heart } from 'lucide-react';



interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
  onSwitchToSignup: () => void;
}

export default function LoginPage({ onLogin, onSwitchToSignup }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  const handleGoogleLogin = () => {
    onLogin('user@gmail.com', 'google-auth');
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
          className="absolute top-0 left-0 w-96 h-96 rounded-full"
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
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 209, 102, 0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Login Card */}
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
            Welcome Back
          </h2>
          <p className="text-center mb-8" style={{ color: 'rgba(47, 79, 79, 0.7)' }}>
            Continue your fitness journey
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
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

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(255, 209, 102, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl text-white flex items-center justify-center gap-2 transition-all"
              style={{
                background: 'linear-gradient(135deg, #FFD166 0%, #FFB703 100%)',
              }}
            >
              Login
              <ArrowRight size={20} />
            </motion.button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px" style={{ background: 'rgba(0, 166, 118, 0.2)' }} />
            <span style={{ color: 'rgba(47, 79, 79, 0.6)' }}>or</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(0, 166, 118, 0.2)' }} />
          </div>

          <motion.button
            onClick={handleGoogleLogin}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 rounded-xl border-2 border-[#00A676]/20 hover:border-[#00A676] transition-all flex items-center justify-center gap-3"
            style={{
              background: 'rgba(248, 255, 244, 0.5)',
              color: '#2F4F4F',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </motion.button>

          <p className="text-center mt-8" style={{ color: 'rgba(47, 79, 79, 0.7)' }}>
            Don't have an account?{' '}
            <button
              onClick={onSwitchToSignup}
              className="hover:underline"
              style={{ color: '#00A676' }}
            >
              Sign up
            </button>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
