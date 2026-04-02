import { motion } from "framer-motion";

interface OrbitMeterProps {
  score: number;
  label: string;
}

export const OrbitMeter = ({ score, label }: OrbitMeterProps) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center p-4 glass-card rounded-full w-48 h-48 sm:w-56 sm:h-56">
      <svg className="absolute inset-0 w-full h-full -rotate-90 transform drop-shadow-[0_0_15px_hsl(var(--primary)/0.4)]" viewBox="0 0 160 160">
        <circle
          className="text-white/5 stroke-current"
          strokeWidth="4"
          fill="transparent"
          r={radius}
          cx="80"
          cy="80"
        />
        <motion.circle
          className="text-primary stroke-current"
          strokeWidth="6"
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="80"
          cy="80"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{ strokeDasharray: circumference }}
        />
      </svg>
      <div className="z-10 flex flex-col items-center justify-center text-center">
        <span className="text-5xl font-extrabold text-glow tracking-tighter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
          {score}
        </span>
        <span className="text-xs text-foreground/80 uppercase tracking-widest mt-2">
          {label}
        </span>
      </div>
      
      {/* Abstract orbital rings */}
      <motion.div 
        className="absolute inset-0 rounded-full border border-secondary/10"
        animate={{ rotate: 360, scale: [1, 1.05, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute inset-4 rounded-full border border-primary/20 border-dashed"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};
