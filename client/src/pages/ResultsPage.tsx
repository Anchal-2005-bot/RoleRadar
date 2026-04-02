import { useParams, Link } from 'react-router-dom';
import { GlassCard } from '../components/cosmic/GlassCard';
import { OrbitMeter } from '../components/cosmic/OrbitMeter';
import { CheckCircle2, XCircle, AlertTriangle, ArrowRight, Download, Bookmark, Repeat, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ResultsPage() {
  const { id } = useParams();
  
  // In a real app we'd fetch the analysis result using the id
  const mockResult = {
    overallScore: 85,
    ats: {
      score: 88,
      passed: ["File is highly compatible (PDF)", "Standard section headers found", "Appropriate contact information present"],
      failed: ["Several graphics detected which ATS may ignore"]
    },
    match: {
      score: 92,
      matched: ["React", "TypeScript", "Frontend Architecture", "UI/UX", "Tailwind CSS"],
      missing: ["GraphQL", "Next.js routing"]
    },
    content: {
      score: 4, // out of 5
      strengths: ["Strong action verbs used in most recent role", "Good progression of responsibilities"],
      improvements: ["Summary is too generic", "Older roles lack quantified achievements"],
      critical: []
    },
    impact: {
      score: 95
    },
    suggestions: [
      {
        id: 1,
        title: "Quantify your impact at TechCorp",
        original: "Worked on frontend features that improved user experience.",
        improved: "Spearheaded frontend development of 3 key features, decreasing page load time by 40% and increasing user retention by 15%.",
        reason: "Adding specific metrics provides undeniable proof of your capability and impact."
      },
      {
        id: 2,
        title: "Action-orient your summary",
        original: "Experienced developer looking for new opportunities.",
        improved: "Senior Frontend Engineer with 5+ years building scalable React applications serving 1M+ MAUs. Expert in creating resilient UI architectures.",
        reason: "Your summary is prime real estate. Use it to establish immediate value rather than stating obvious intent."
      }
    ]
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl pb-32">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-glow">Analysis Complete</h1>
          <p className="text-muted-foreground mt-2">ID: {id} • Generated just now</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3">
          <button className="flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm">
            <Download className="w-4 h-4 mr-2" /> Export PDF
          </button>
          <button className="flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm">
            <Bookmark className="w-4 h-4 mr-2" /> Save
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Score - Left Col on Desktop */}
        <div className="lg:col-span-1 border-r border-white/10 pr-8">
          <div className="sticky top-24 flex flex-col items-center pt-8">
            <h2 className="text-2xl font-bold font-display mb-8 text-center text-white/90">Career Orbit Score</h2>
            <OrbitMeter score={mockResult.overallScore} label="Overall Trajectory" />
            
            <p className="text-center mt-8 text-muted-foreground">
              You are on a stable trajectory. Fix the critical issues to achieve escape velocity.
            </p>
          </div>
        </div>

        {/* Breakdown & Insights - Right Col on Desktop */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlassCard className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold font-display text-lg">ATS Compatibility</h3>
                <span className="text-2xl font-black text-primary">{mockResult.ats.score}/100</span>
              </div>
              <ul className="space-y-2 text-sm mt-4 border-t border-white/10 pt-4">
                {mockResult.ats.passed.map((item, i) => (
                  <li key={i} className="flex items-start text-muted-foreground"><CheckCircle2 className="w-4 h-4 text-success mr-2 mt-0.5 shrink-0" /> {item}</li>
                ))}
                {mockResult.ats.failed.map((item, i) => (
                  <li key={i} className="flex items-start text-warning-light"><XCircle className="w-4 h-4 text-warning mr-2 mt-0.5 shrink-0" /> {item}</li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold font-display text-lg">Job Match</h3>
                <span className="text-2xl font-black text-secondary">{mockResult.match.score}%</span>
              </div>
              <div className="text-sm border-t border-white/10 pt-4">
                <p className="mb-2 font-medium text-white/80">Matched Forces:</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {mockResult.match.matched.map((m, i) => <span key={i} className="bg-success/20 text-success-light px-2 py-1 rounded text-xs">{m}</span>)}
                </div>
                <p className="mb-2 font-medium text-white/80">Missing Elements:</p>
                <div className="flex flex-wrap gap-2">
                  {mockResult.match.missing.map((m, i) => <span key={i} className="bg-destructive/20 text-destructive-foreground px-2 py-1 rounded text-xs">{m}</span>)}
                </div>
              </div>
            </GlassCard>
          </div>

          <GlassCard className="p-8">
            <h3 className="font-bold font-display text-xl mb-6">Diagnostic Insights</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-success-light font-bold flex items-center mb-3"><CheckCircle2 className="mr-2" /> Optimal Strengths</h4>
                <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                  {mockResult.content.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
              
              <div>
                <h4 className="text-warning-light font-bold flex items-center mb-3"><AlertTriangle className="mr-2" /> Course Corrections Needed</h4>
                <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                  {mockResult.content.improvements.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            </div>
          </GlassCard>
          
          <div className="space-y-4">
            <h3 className="font-bold font-display text-xl mb-6 flex items-center">
              <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center mr-3 text-sm">AI</span> 
              Cosmic Enhancements
            </h3>
            
            {mockResult.suggestions.map((suggestion) => (
              <SuggestionAccordion key={suggestion.id} suggestion={suggestion} />
            ))}
          </div>

        </div>
      </div>

      {/* Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-t border-white/5 p-4 z-40">
        <div className="container mx-auto max-w-6xl flex overflow-x-auto gap-4 hide-scrollbar">
          <Link to="/features/improve-bullets" className="whitespace-nowrap flex-1 flex items-center justify-center px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-medium transition-colors border border-white/10">
            Improve Bullets 
          </Link>
          <Link to="/features/cover-letter" className="whitespace-nowrap flex-1 flex items-center justify-center px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-medium transition-colors border border-white/10">
            Generate Cover Letter
          </Link>
          <Link to="/features/mock-interview" className="whitespace-nowrap flex-1 flex items-center justify-center px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-medium transition-colors border border-white/10">
            Mock Interview
          </Link>
          <Link to="/analyze" className="whitespace-nowrap flex items-center justify-center px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-bold transition-colors box-glow ml-auto">
            <Repeat className="w-4 h-4 mr-2" /> New Scan
          </Link>
        </div>
      </div>
    </div>
  );
}

function SuggestionAccordion({ suggestion }: { suggestion: any }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-white/10 rounded-xl overflow-hidden bg-white/5">
      <button 
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-medium text-white/90">{suggestion.title}</span>
        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: 'auto', opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 border-t border-white/5 mt-2 space-y-4">
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-sm">
                <span className="text-xs uppercase text-destructive-foreground font-bold tracking-wider mb-1 block">Original</span>
                <p className="text-white/80">{suggestion.original}</p>
              </div>
              
              <div className="flex justify-center -my-2 relative z-10"><ArrowRight className="text-primary w-5 h-5 rotate-90 md:rotate-0" /></div>
              
              <div className="bg-success/10 border border-success/20 rounded-lg p-3 text-sm">
                <span className="text-xs uppercase text-success-light font-bold tracking-wider mb-1 block">Improved</span>
                <p className="text-white">{suggestion.improved}</p>
              </div>
              
              <p className="text-xs font-mono text-muted-foreground mt-4 pb-2">
                <span className="text-accent">Why?</span> {suggestion.reason}
              </p>
              
              <button className="w-full mt-2 bg-white/10 hover:bg-white/20 py-2 rounded text-sm text-white font-medium transition-colors">
                Apply to Document
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
