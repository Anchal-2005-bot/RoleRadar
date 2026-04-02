import { useAuthStore } from '../store/useAuthStore';
import { GlassCard } from '../components/cosmic/GlassCard';
import { OrbitMeter } from '../components/cosmic/OrbitMeter';
import { ConstellationGraph } from '../components/cosmic/ConstellationGraph';
import { Link } from 'react-router-dom';
import { Rocket, FileText, Zap, BookOpen, Star, TrendingUp, History, Play } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { user } = useAuthStore();
  
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const timeOfDay = new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening';

  return (
    <div className="container mx-auto px-4 py-8 space-y-8 max-w-7xl">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">
            Good {timeOfDay}, <span className="text-primary text-glow">{user?.displayName?.split(' ')[0] || 'Explorer'}</span>. 
            Ready to explore?
          </h1>
          <p className="text-muted-foreground">{today}</p>
        </div>
        <Link 
          to="/analyze"
          className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-full box-glow transition-transform hover:scale-105 group"
        >
          <Rocket className="mr-2 w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          Launch New Analysis
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Scores & Features */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <GlassCard className="flex flex-col items-center justify-center p-4">
              <OrbitMeter score={88} label="ATS Score" />
            </GlassCard>
            
            <GlassCard className="flex flex-coljustify-between p-5 space-y-4">
              <h3 className="text-muted-foreground font-mono text-xs uppercase tracking-wider">Job Match</h3>
              <div className="flex items-end items-baseline gap-2">
                <span className="text-4xl font-display font-bold">92%</span>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[92%]" />
              </div>
            </GlassCard>

            <GlassCard className="flex flex-col justify-between p-5 space-y-4">
              <h3 className="text-muted-foreground font-mono text-xs uppercase tracking-wider">Content Score</h3>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className={`w-8 h-8 ${star <= 4 ? 'fill-accent text-accent' : 'text-white/20'}`} />
                ))}
              </div>
              <p className="text-sm font-medium">Exceptional</p>
            </GlassCard>

            <GlassCard className="flex flex-col justify-between p-5 space-y-4">
              <h3 className="text-muted-foreground font-mono text-xs uppercase tracking-wider">Impact Score</h3>
              <div className="flex items-center justify-between">
                <span className="text-4xl font-display font-bold text-glow">95</span>
                <div className="flex items-center text-success bg-success/10 px-2 py-1 rounded text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" /> +12
                </div>
              </div>
              <p className="text-xs text-muted-foreground whitespace-nowrap">vs previous scan</p>
            </GlassCard>
          </div>

          <div>
            <h2 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
              <Zap className="text-primary" /> Quick Actions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <QuickActionCard icon={<FileText />} title="Improve Bullets" desc="AI rewrites your experience" />
              <QuickActionCard icon={<BookOpen />} title="Cover Letter" desc="Generate matching letter" />
              <QuickActionCard icon={<Play />} title="Mock Interview" desc="Practice your pitch" />
            </div>
          </div>
          
          <GlassCard>
            <h2 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
              <History className="text-primary" /> Analysis History
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-white/5 border-b border-white/10">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">Date</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3 text-center">ATS Score</th>
                    <th className="px-4 py-3 text-center">Match</th>
                    <th className="px-4 py-3 rounded-tr-lg">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { date: 'Oct 24', role: 'Frontend Engineer', ats: 88, match: 92 },
                    { date: 'Oct 15', role: 'React Developer', ats: 76, match: 80 },
                    { date: 'Sep 30', role: 'Software Engineer II', ats: 65, match: 70 },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4">{row.date}</td>
                      <td className="px-4 py-4 font-medium">{row.role}</td>
                      <td className="px-4 py-4 text-center">
                        <span className={`px-2 py-1 rounded text-xs ${row.ats > 80 ? 'bg-success/20 text-success-light' : 'bg-warning/20 text-warning-light'}`}>
                          {row.ats}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">{row.match}%</td>
                      <td className="px-4 py-4">
                        <Link to={`/results/${i}`} className="text-primary hover:text-accent font-medium text-xs">View Report</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

        </div>

        {/* Right Column: Skill Constellation */}
        <div className="space-y-6">
          <GlassCard className="h-full flex flex-col">
            <h2 className="text-xl font-display font-bold mb-2">Skill Constellation</h2>
            <p className="text-sm text-muted-foreground mb-4">Your current technical orbit mapped out.</p>
            <div className="flex-1 min-h-[300px]">
              <ConstellationGraph 
                skills={['React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind', 'GraphQL', 'AWS']}
                missingSkills={['Python', 'Docker', 'Kubernetes']}
              />
            </div>
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/10">
              <span className="flex items-center text-xs"><div className="w-2 h-2 rounded-full bg-primary mr-2"/> Acquired</span>
              <span className="flex items-center text-xs"><div className="w-2 h-2 rounded-full bg-muted-foreground mr-2"/> Missing for Target</span>
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}

function QuickActionCard({ icon, title, desc }: any) {
  return (
    <motion.button 
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="flex flex-col items-start p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all group text-left"
    >
      <div className="p-2 bg-primary/20 text-primary rounded-lg mb-3 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="font-bold">{title}</h4>
      <p className="text-xs text-muted-foreground mt-1">{desc}</p>
    </motion.button>
  );
}
