import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { KeyRound, Lock, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, isAdmin } = useAuth();
  const navigate = useNavigate();

  if (isAdmin) {
    return (
      <div className="max-w-md mx-auto mt-20 p-8 bg-bg-secondary rounded-2xl border border-border-primary text-center">
        <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <KeyRound className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Already Logged In</h1>
        <p className="text-text-secondary mb-8">You already have admin access.</p>
        <button
          onClick={() => navigate('/')}
          className="w-full py-3 bg-electric-blue text-white rounded-xl font-medium hover:brightness-110 transition-all"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    const result = await login(password);
    if (result.success) {
      navigate('/');
    } else {
      setErrorMessage(result.error || 'Invalid passkey.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary px-4 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-from)_0%,_transparent_25%),radial-gradient(circle_at_bottom_left,_var(--tw-gradient-from)_0%,_transparent_25%)] from-electric-blue/5">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 bg-bg-secondary rounded-3xl border border-border-primary shadow-2xl relative overflow-hidden"
      >
        <button 
          onClick={() => navigate('/')}
          className="absolute top-4 left-4 text-xs font-bold text-text-muted hover:text-electric-blue flex items-center transition-colors"
        >
          <div className="w-6 h-6 flex items-center justify-center rounded-full bg-bg-primary border border-border-primary mr-2">←</div>
          Back to Portfolio
        </button>

        <div className="flex justify-center mb-8 mt-4">
          <div className="p-4 bg-electric-blue/10 rounded-2xl">
            <Lock className="w-8 h-8 text-electric-blue" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center mb-2">Admin Access</h1>
        <p className="text-text-secondary text-center mb-8 text-sm">
          Enter your secret passkey to gain portfolio management rights.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-text-secondary">Secret Passkey</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-bg-primary border border-border-primary rounded-xl focus:ring-2 focus:ring-electric-blue outline-none transition-all"
                required
              />
              <KeyRound className="w-5 h-5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
            {errorMessage && (
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-red-500 text-xs mt-2 flex items-center"
              >
                <AlertCircle className="w-3 h-3 mr-1" />
                {errorMessage}
              </motion.p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-electric-blue text-white rounded-xl font-medium hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span>Verify Identity</span>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-border-primary text-center">
          <p className="text-xs text-text-muted italic">
            Tip: You can set your <code className="bg-bg-primary px-1 rounded">ADMIN_PASSWORD</code> in the app settings to control this passkey.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
