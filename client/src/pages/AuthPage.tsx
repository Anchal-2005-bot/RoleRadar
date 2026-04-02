import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '../components/cosmic/GlassCard';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, User, Github, AlertCircle } from 'lucide-react';

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(searchParams.get('mode') !== 'signup');
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
  
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Basic validation
    if (!formData.email || !formData.password) {
      setError('All fields are required to enter orbit.');
      return;
    }
    if (!isLogin && !formData.name) {
      setError('Your cosmic designation (Name) is required.');
      return;
    }
    
    // Mock authentication for skeleton
    setUser({ uid: 'mock-id', email: formData.email, displayName: formData.name } as any);
    navigate('/dashboard');
  };

  const handleGoogleMock = () => {
    setUser({ uid: 'mock-google-id', email: 'google@roleradar.co', displayName: 'Google Explorer' } as any);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex w-full">
      {/* Left side cosmic illustration */}
      <div className="hidden lg:flex w-1/2 p-12 flex-col justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero mix-blend-screen opacity-50" />
        <motion.div 
          className="relative z-10 space-y-8"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-black font-display text-glow">
            Discover Your<br/>True Potential
          </h1>
          <p className="text-lg text-muted-foreground max-w-md">
            Join thousands of explorers optimizing their resumes using advanced ATS algorithms and AI magic.
          </p>
          <div className="w-64 h-64 border-[1px] border-primary/20 rounded-full animate-orbit-slow relative">
            <div className="absolute top-0 right-1/4 w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_hsl(var(--primary))]" />
            <div className="absolute bottom-1/4 left-0 w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_hsl(var(--accent))]" />
          </div>
        </motion.div>
      </div>

      {/* Right side form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <GlassCard glow className="p-8">
            <div className="flex bg-white/5 p-1 rounded-full mb-8 relative">
              <div 
                className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-full transition-all duration-300 ease-out"
                style={{ left: isLogin ? '4px' : 'calc(50% + 0px)' }}
              />
              <button 
                className={`flex-1 py-2 text-sm font-bold z-10 transition-colors ${isLogin ? 'text-white' : 'text-muted-foreground'}`}
                onClick={() => setIsLogin(true)}
              >
                Sign In
              </button>
              <button 
                className={`flex-1 py-2 text-sm font-bold z-10 transition-colors ${!isLogin ? 'text-white' : 'text-muted-foreground'}`}
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </button>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-3 bg-destructive/10 border border-destructive/50 text-destructive text-sm rounded flex items-center gap-2"
              >
                <AlertCircle size={16} /> {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="popLayout">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2"
                  >
                    <label className="text-sm text-muted-foreground">Astronaut Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-primary transition-colors text-white"
                        value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Email Frequency</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-primary transition-colors text-white"
                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-sm text-muted-foreground">Cosmic Passcode</label>
                  {isLogin && <a href="#" className="text-xs text-primary hover:underline">Lost in space?</a>}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-primary transition-colors text-white"
                    value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-[0_0_15px_hsl(var(--primary)/0.4)] mt-4"
              >
                {isLogin ? 'Initiate Link' : 'Create Coordinates'}
              </motion.button>
            </form>

            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="h-px bg-white/10 flex-1" />
              <span className="text-xs text-muted-foreground uppercase tracking-widest">or align with</span>
              <div className="h-px bg-white/10 flex-1" />
            </div>

            <div className="mt-6">
              <button 
                type="button"
                onClick={handleGoogleMock}
                className="w-full flex items-center justify-center gap-3 py-2.5 bg-white border border-white/10 rounded-lg font-bold text-gray-900 shadow-sm hover:bg-gray-100 transition-colors"
              >
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                Google Network
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
