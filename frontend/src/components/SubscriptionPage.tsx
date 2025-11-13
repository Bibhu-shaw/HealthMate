import { useState } from 'react';
import { motion } from "framer-motion";
import React from 'react';
import { CreditCard, Lock, Check, X, Crown, Zap, Heart, Shield, ArrowRight } from 'lucide-react';

interface SubscriptionPageProps {
  onClose: () => void;
  onSubscribe: (plan: string) => void;
}

export default function SubscriptionPage({ onClose, onSubscribe }: SubscriptionPageProps) {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [processing, setProcessing] = useState(false);

  const formatCardNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    const groups = numbers.match(/.{1,4}/g);
    return groups ? groups.join(' ') : numbers;
  };

  const formatExpiry = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length >= 2) {
      return numbers.slice(0, 2) + '/' + numbers.slice(2, 4);
    }
    return numbers;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    
    setTimeout(() => {
      onSubscribe(selectedPlan);
      setProcessing(false);
    }, 2000);
  };

  const plans = {
    monthly: {
      price: 29,
      period: 'month',
      save: null
    },
    yearly: {
      price: 249,
      period: 'year',
      save: '30%'
    }
  };

  const features = [
    'AI-Powered Diet Plans',
    'Personalized Workout Routines',
    'Progress Tracking Dashboard',
    'Expert Dietitian Consultations',
    '24/7 Emergency Hospital Booking',
    'Premium Support'
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{
        background: 'rgba(47, 79, 79, 0.5)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#00A676]/20"
        style={{
          background: 'linear-gradient(135deg, #F8FFF4 0%, #E0F7E9 100%)',
          boxShadow: '0 20px 60px rgba(0, 166, 118, 0.2)',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#00A676]/20 hover:bg-[#00A676] hover:text-white transition-all z-10"
          style={{ background: 'rgba(255, 255, 255, 0.9)', color: '#2F4F4F' }}
        >
          <X size={20} />
        </button>

        <div className="p-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="flex justify-center mb-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #FFD166 0%, #FFB703 100%)',
                  boxShadow: '0 4px 16px rgba(255, 209, 102, 0.4)',
                }}
              >
                <Crown className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-4xl mb-3" style={{ color: '#2F4F4F' }}>
              Upgrade to Premium
            </h2>
            <p className="text-lg" style={{ color: 'rgba(47, 79, 79, 0.7)' }}>
              Unlock all features and accelerate your fitness journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Plan Selection & Features */}
            <div>
              {/* Plan Toggle */}
              <div className="mb-8">
                <label className="block mb-3" style={{ color: '#2F4F4F' }}>
                  Choose Your Plan
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPlan('monthly')}
                    className="p-4 rounded-xl border-2 transition-all text-center"
                    style={{
                      background: selectedPlan === 'monthly' 
                        ? 'linear-gradient(135deg, #00A676 0%, #00C49A 100%)' 
                        : 'rgba(255, 255, 255, 0.7)',
                      borderColor: selectedPlan === 'monthly' ? '#00A676' : 'rgba(0, 166, 118, 0.2)',
                      color: selectedPlan === 'monthly' ? '#fff' : '#2F4F4F',
                    }}
                  >
                    <div className="text-2xl mb-1">${plans.monthly.price}</div>
                    <div className="text-sm opacity-90">per month</div>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPlan('yearly')}
                    className="p-4 rounded-xl border-2 transition-all text-center relative"
                    style={{
                      background: selectedPlan === 'yearly' 
                        ? 'linear-gradient(135deg, #00A676 0%, #00C49A 100%)' 
                        : 'rgba(255, 255, 255, 0.7)',
                      borderColor: selectedPlan === 'yearly' ? '#00A676' : 'rgba(0, 166, 118, 0.2)',
                      color: selectedPlan === 'yearly' ? '#fff' : '#2F4F4F',
                    }}
                  >
                    <div className="absolute -top-2 -right-2 bg-[#FFD166] text-white text-xs px-2 py-1 rounded-full">
                      Save 30%
                    </div>
                    <div className="text-2xl mb-1">${plans.yearly.price}</div>
                    <div className="text-sm opacity-90">per year</div>
                  </motion.button>
                </div>
              </div>

              {/* Features List */}
              <div
                className="p-6 rounded-2xl border border-[#00A676]/20"
                style={{
                  background: 'rgba(255, 255, 255, 0.7)',
                }}
              >
                <h3 className="text-xl mb-4 flex items-center gap-2" style={{ color: '#2F4F4F' }}>
                  <Zap size={24} color="#00A676" />
                  Premium Features
                </h3>
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: '#00A676' }}
                      >
                        <Check size={16} color="#fff" />
                      </div>
                      <span style={{ color: '#2F4F4F' }}>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Payment Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block mb-2" style={{ color: '#2F4F4F' }}>
                    Card Number
                  </label>
                  <div className="relative">
                    <CreditCard
                      className="absolute left-4 top-1/2 transform -translate-y-1/2"
                      size={20}
                      color="#00A676"
                    />
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      maxLength={19}
                      required
                      placeholder="1234 5678 9012 3456"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-[#00A676]/20 focus:border-[#00A676] outline-none transition-all"
                      style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#2F4F4F',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2" style={{ color: '#2F4F4F' }}>
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#00A676]/20 focus:border-[#00A676] outline-none transition-all"
                    style={{
                      background: 'rgba(255, 255, 255, 0.9)',
                      color: '#2F4F4F',
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2" style={{ color: '#2F4F4F' }}>
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      maxLength={5}
                      required
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#00A676]/20 focus:border-[#00A676] outline-none transition-all"
                      style={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#2F4F4F',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block mb-2" style={{ color: '#2F4F4F' }}>
                      CVV
                    </label>
                    <div className="relative">
                      <Lock
                        className="absolute left-4 top-1/2 transform -translate-y-1/2"
                        size={20}
                        color="#00A676"
                      />
                      <input
                        type="text"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        maxLength={3}
                        required
                        placeholder="123"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-[#00A676]/20 focus:border-[#00A676] outline-none transition-all"
                        style={{
                          background: 'rgba(255, 255, 255, 0.9)',
                          color: '#2F4F4F',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Security Badge */}
                <div
                  className="p-4 rounded-xl flex items-center gap-3"
                  style={{
                    background: 'rgba(0, 166, 118, 0.1)',
                    border: '1px solid rgba(0, 166, 118, 0.2)',
                  }}
                >
                  <Shield size={20} color="#00A676" />
                  <div className="flex-1">
                    <div className="text-sm" style={{ color: '#2F4F4F' }}>
                      Secure Payment
                    </div>
                    <div className="text-xs" style={{ color: 'rgba(47, 79, 79, 0.7)' }}>
                      Your payment information is encrypted and secure
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={processing}
                  whileHover={{ scale: processing ? 1 : 1.02, boxShadow: '0 8px 24px rgba(255, 209, 102, 0.4)' }}
                  whileTap={{ scale: processing ? 1 : 0.98 }}
                  className="w-full py-4 rounded-xl text-white flex items-center justify-center gap-2 transition-all"
                  style={{
                    background: processing 
                      ? 'rgba(0, 166, 118, 0.5)' 
                      : 'linear-gradient(135deg, #FFD166 0%, #FFB703 100%)',
                    cursor: processing ? 'not-allowed' : 'pointer',
                  }}
                >
                  {processing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Subscribe for ${plans[selectedPlan].price}/{plans[selectedPlan].period}
                      <ArrowRight size={20} />
                    </>
                  )}
                </motion.button>

                <p className="text-center text-xs" style={{ color: 'rgba(47, 79, 79, 0.6)' }}>
                  Cancel anytime. By subscribing, you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
