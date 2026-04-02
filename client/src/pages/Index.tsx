import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OrbitMeter } from "@/components/cosmic/OrbitMeter";
import { GlassCard } from "@/components/cosmic/GlassCard";
import { FileUp, Rocket, Sparkles, Building, CheckCircle2, ChevronRight, XCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function Index() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };
  
  const handleAnalyze = async () => {
    if (!file) {
      toast({ title: "Error", description: "Please upload a resume first.", variant: "destructive" });
      return;
    }
    if (!jobDescription.trim()) {
      toast({ title: "Error", description: "Please provide a target job description.", variant: "destructive" });
      return;
    }

    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);

      const response = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let errDesc = "Unknown server error";
        try {
          const errData = await response.json();
          errDesc = errData.details || errData.error || errDesc;
        } catch(e) {}
        throw new Error(errDesc);
      }

      const data = await response.json();
      setAnalysis(data);
      
      toast({
        title: "Analysis Complete",
        description: "Your cosmic career coordinates have been mapped.",
      });
    } catch (error: any) {
      console.error(error);
      toast({ 
        title: "Error", 
        description: error.message || "Failed to connect to the backend. Please ensure the server is running on port 5000.", 
        variant: "destructive" 
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen stars-bg text-foreground overflow-x-hidden relative pb-20">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-[120px] pointer-events-none" />

      <main className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-2">
            <Rocket className="text-primary w-8 h-8" />
            <h1 className="text-2xl font-bold tracking-tighter">RoleRadar</h1>
          </div>
          <Button variant="outline" className="glass-panel text-white border-white/20 hover:bg-white/10">
            Command Center
          </Button>
        </header>

        <AnimatePresence mode="wait">
          {!analysis ? (
            <motion.div 
              key="upload"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              <section className="text-center space-y-6">
                <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                  Navigate Your <br/>
                  <span className="cosmic-text">Career Universe</span>
                </h2>
                <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
                  Optimize your resume with our AI-powered ATS scanner and job matchmaking engine. Discover your skill constellations and land your dream role.
                </p>
              </section>

              <div className="max-w-2xl mx-auto space-y-8">
                <input 
                  type="file" 
                  accept=".pdf,.docx" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleFileChange}
                />
                
                <GlassCard 
                  glow 
                  className="text-center p-12 border-2 border-dashed border-white/20 hover:border-primary/50 cursor-pointer transition-colors"
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="w-20 h-20 mx-auto bg-card rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                    {isUploading ? (
                      <Sparkles className="w-10 h-10 text-primary animate-pulse" />
                    ) : (
                      <FileUp className="w-10 h-10 text-primary" />
                    )}
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">
                    {file ? file.name : "Engage Resume Upload"}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {file ? "File ready for analysis." : "Drag & drop your PDF here to initiate sequence"}
                  </p>
                </GlassCard>

                <GlassCard>
                  <Label className="text-lg mb-2 block font-semibold text-white/90">Target Destination (Job Description)</Label>
                  <textarea 
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white/90 focus:ring-primary focus:border-primary transition-all resize-none h-32"
                    placeholder="Paste the job requirements to calibrate your match score..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                  />
                </GlassCard>
                
                <div className="flex justify-center mt-6">
                  <Button 
                    onClick={handleAnalyze} 
                    disabled={isUploading} 
                    className="bg-primary hover:bg-primary/80 lg:w-1/2 rounded-full h-14 text-xl tracking-wide shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all"
                  >
                    {isUploading ? (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 animate-spin" /> Scanning...
                      </span>
                    ) : (
                      "Initiate Launch Sequence"
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Overall Score */}
              <GlassCard glow className="flex flex-col items-center justify-center py-12 relative overflow-hidden">
                <div className="absolute top-4 right-4 cursor-pointer" onClick={() => setAnalysis(null)}>
                  <XCircle className="w-6 h-6 text-white/40 hover:text-white transition-colors" />
                </div>
                <div className="flex flex-col items-center gap-4">
                  <span className="text-sm uppercase tracking-widest text-primary font-semibold flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Overall Match Score
                  </span>
                  <OrbitMeter score={analysis.overallScore || 0} label="Job Match" />
                </div>
              </GlassCard>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "ATS Friendliness", value: analysis.metrics?.atsFriendliness, color: "bg-purple-500" },
                  { label: "Content Quality", value: analysis.metrics?.contentQuality, color: "bg-blue-500" },
                  { label: "Impact", value: analysis.metrics?.impact, color: "bg-pink-500" },
                  { label: "Brevity", value: analysis.metrics?.brevity, color: "bg-cyan-500" }
                ].map((metric, i) => (
                  <GlassCard key={i} className="p-4 flex flex-col gap-3">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold line-clamp-1 flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${metric.color} shadow-[0_0_8px_currentColor]`} /> {metric.label}
                    </span>
                    <div className="flex items-end justify-between">
                      <span className="text-2xl font-bold">{metric.value || 0}%</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${metric.value || 0}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className={`h-full ${metric.color}`}
                      />
                    </div>
                  </GlassCard>
                ))}
              </div>

              {/* Job Keywords Match Progress */}
              <GlassCard>
                <div className="flex justify-between text-sm uppercase tracking-widest font-semibold mb-4">
                  <span className="text-white/80">Job Keywords Match Progress</span>
                  <span className="text-primary">{analysis.keywordMatch || 0}%</span>
                </div>
                <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden relative border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${analysis.keywordMatch || 0}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-secondary via-primary to-pink-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                  />
                </div>
              </GlassCard>

              {/* Missing Keywords */}
              <div className="space-y-4">
                <h3 className="text-sm uppercase tracking-widest font-semibold text-muted-foreground ml-2">Missing Keywords</h3>
                <div className="flex flex-wrap gap-3">
                  {(analysis.missingKeywords || []).map((kw: string, i: number) => (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      key={i} 
                      className="px-4 py-2 rounded-lg border border-primary/40 bg-primary/10 text-primary-100 font-medium tracking-wide flex items-center gap-2 shadow-[0_0_10px_rgba(168,85,247,0.15)]"
                    >
                      <AlertCircle className="w-4 h-4" /> {kw}
                    </motion.div>
                  ))}
                  {(!analysis.missingKeywords || analysis.missingKeywords.length === 0) && (
                    <div className="text-muted-foreground text-sm italic py-2">No critical missing keywords found!</div>
                  )}
                </div>
              </div>

              {/* Suggested Bullet Points */}
              <div className="space-y-4">
                <h3 className="text-sm uppercase tracking-widest font-semibold text-muted-foreground ml-2 mt-8">Suggested Bullet Points</h3>
                <div className="grid gap-4">
                  {(analysis.suggestedBullets || []).map((bullet: any, i: number) => (
                    <GlassCard key={i} className="flex gap-4 items-start p-5 border-l-4 border-l-primary hover:bg-card/60 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-white/90 text-sm">{bullet.title}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{bullet.text}</p>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>

              {/* Other Insights */}
              <div className="space-y-4">
                <h3 className="text-sm uppercase tracking-widest font-semibold text-muted-foreground ml-2 mt-8">Other Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(analysis.insights || []).map((insight: any, i: number) => (
                    <GlassCard key={i} className="p-5 flex flex-col gap-2">
                      <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center mb-2">
                        <Building className="w-4 h-4 text-secondary" />
                      </div>
                      <h4 className="font-bold text-sm text-white">{insight.title}</h4>
                      <div className={`text-xs uppercase font-bold tracking-wider w-max px-2 py-1 rounded ${insight.status === 'Strong' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {insight.status}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">{insight.description}</p>
                    </GlassCard>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-center pt-8 pb-4">
                <Button onClick={() => setAnalysis(null)} variant="outline" className="border-white/20 glass-panel">
                  Analyze Another Mission
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}