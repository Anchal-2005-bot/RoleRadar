import { motion } from 'framer-motion';
import { Sparkles, Target, Zap, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GlassCard } from '../components/cosmic/GlassCard';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] text-center px-4">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, type: "spring" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10 pointer-events-none"
      />
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto space-y-8"
      >
        <div className="inline-flex items-center justify-center px-3 py-1 text-sm font-medium rounded-full bg-white/5 border border-white/10 text-glow">
          <Sparkles className="w-4 h-4 mr-2 text-primary" />
          The Cosmic Career Universe
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black font-display tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white via-white/90 to-primary">
          Navigate Your <br/>
          <span className="text-glow">Career Universe</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto tracking-wide">
          AI-powered resume analysis that helps you orbit your dream job and leave the black hole of rejected applications.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Link
            to="/auth"
            className="group relative px-8 py-4 bg-primary text-white rounded-full font-bold text-lg overflow-hidden box-glow"
          >
            <span className="relative z-10 flex items-center">
              Launch Your Career
              <Rocket className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          
          <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-medium text-lg hover:bg-white/10 transition-colors">
            Watch Demo
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-32 relative z-10 w-full mb-32">
        <FeatureCard 
          icon={<Target />} 
          title="ATS Orbit Scan" 
          desc="Map your resume against current ATS parsers and ensure you don't get lost in the void." 
        />
        <FeatureCard 
          icon={<Zap />} 
          title="Bullet Booster" 
          desc="AI-enhanced action verbs and quantifiable metrics to make your experience shine out." 
          glow
        />
        <FeatureCard 
          icon={<Rocket />} 
          title="Job Match Constellation" 
          desc="Calculate exactly how your skills map to any given job description." 
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc, glow }: any) {
  return (
    <GlassCard glow={glow} className="flex flex-col items-center text-center space-y-4">
      <div className="p-3 bg-primary/10 rounded-2xl text-primary">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-display">{title}</h3>
      <p className="text-muted-foreground">{desc}</p>
    </GlassCard>
  );
}
