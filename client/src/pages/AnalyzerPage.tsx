import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysisStore } from '../store/useAnalysisStore';
import { useAuthStore } from '../store/useAuthStore';
import { GlassCard } from '../components/cosmic/GlassCard';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Briefcase, Rocket, CheckCircle2, ChevronRight, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AnalyzerPage() {
  const { currentStep, setCurrentStep, setResumeText, setJobDescription, setAnalysisResults, jobDescription, resumeText } = useAnalysisStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  
  const [launching, setLaunching] = useState(false);
  const [launchPhase, setLaunchPhase] = useState(0);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    const selectedFile = acceptedFiles[0];
    
    if (selectedFile.size > 5 * 1024 * 1024) {
      setUploadError('File exceeds 5MB limit. Please compress and try again.');
      return;
    }
    
    setFile(selectedFile);
    setUploadError('');
    setIsUploading(true);

    // Mock upload parsing for skeleton
    setTimeout(() => {
      setResumeText("Mock parsed text from: " + selectedFile.name);
      setIsUploading(false);
    }, 1500);
    
    /* Real implementation snippet for later:
    const formData = new FormData();
    formData.append('resume', selectedFile);
    const res = await fetch('http://localhost:5000/api/upload', { method: 'POST', body: formData });
    const data = await res.json();
    setResumeText(data.extractedText);
    */
  }, [setResumeText]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1
  });

  const launchAnalysis = () => {
    setLaunching(true);
    
    const phases = [
      "Scanning your orbit...",
      "Mapping constellations...",
      "Calculating trajectory...",
      "Landing insights..."
    ];
    
    let currentPhase = 0;
    const interval = setInterval(() => {
      currentPhase++;
      setLaunchPhase(currentPhase);
      
      if (currentPhase >= phases.length) {
        clearInterval(interval);
        
        // Mock results
        setAnalysisResults({
          id: 'test-123',
          atsScore: 88,
          jobMatch: 92,
          contentScore: 4,
          impactScore: 95
        });
        
        navigate('/results/test-123');
      }
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl min-h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold flex items-center gap-3 text-glow">
          <Rocket className="text-primary" /> Orbital Scan Setup
        </h1>
        <p className="text-muted-foreground mt-2">Initialize your flight path parameters.</p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0" />
        <div 
          className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 transition-all duration-500 ease-out box-glow" 
          style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
        />
        
        {[
          { step: 1, icon: <FileText />, label: 'Payload (Resume)' },
          { step: 2, icon: <Briefcase />, label: 'Target (Job)' },
          { step: 3, icon: <Rocket />, label: 'Launch' }
        ].map((s) => (
          <div key={s.step} className="relative z-10 flex flex-col items-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 border-background transition-colors duration-300 ${
              currentStep >= s.step ? 'bg-primary text-white shadow-[0_0_15px_hsl(var(--primary))]' : 'bg-surface text-muted-foreground'
            }`}>
              {s.icon}
            </div>
            <span className={`absolute top-14 text-xs font-bold whitespace-nowrap ${currentStep >= s.step ? 'text-white' : 'text-muted-foreground'}`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 mt-8">
        <AnimatePresence mode="wait">
          
          {/* STEP 1 */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <GlassCard className="p-8">
                <h2 className="text-xl font-bold mb-4">Attach Resume Payload</h2>
                
                <div 
                  {...getRootProps()} 
                  className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${
                    isDragActive ? 'border-primary bg-primary/10 scale-[1.02]' : 
                    file ? 'border-success bg-success/5' : 'border-white/20 hover:border-primary/50 hover:bg-white/5'
                  }`}
                >
                  <input {...getInputProps()} />
                  
                  {isUploading ? (
                    <div className="space-y-4 flex flex-col items-center">
                      <RefreshCw className="w-12 h-12 text-primary animate-spin" />
                      <p className="font-medium text-primary text-glow">Parsing document structure...</p>
                    </div>
                  ) : file ? (
                    <div className="space-y-4 flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-success-light" />
                      </div>
                      <div>
                        <p className="font-bold text-lg">{file.name}</p>
                        <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <button 
                        className="text-xs text-destructive hover:underline mt-2 p-2"
                        onClick={(e) => { e.stopPropagation(); setFile(null); setResumeText(''); }}
                      >
                        Remove payload
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                        <Upload className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <p className="font-medium text-lg">Drag & drop your resume here</p>
                      <p className="text-sm text-muted-foreground">Supports PDF and DOCX (Max 5MB)</p>
                      <div className="py-2 px-6 rounded-full bg-white/10 text-sm font-medium mt-4">
                        Browse Files
                      </div>
                    </div>
                  )}
                </div>
                {uploadError && <p className="text-destructive text-sm mt-3">{uploadError}</p>}
                
                <div className="mt-8 flex justify-end">
                  <button
                    disabled={!resumeText}
                    onClick={() => setCurrentStep(2)}
                    className={`flex items-center px-6 py-3 rounded-full font-bold transition-all ${
                      resumeText ? 'bg-primary text-white hover:bg-primary/90 box-glow' : 'bg-white/10 text-white/30 cursor-not-allowed'
                    }`}
                  >
                    Next: Set Target <ChevronRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <GlassCard className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Define Target Orbit (Job Description)</h2>
                  <button className="text-sm text-primary hover:underline">Or use Job Title only</button>
                </div>
                
                <textarea
                  value={jobDescription || ''}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job description here... (The more detail, the better the AI can align your orbit)"
                  className="w-full h-64 bg-surface/50 border border-white/10 rounded-xl p-4 focus:border-primary outline-none transition-colors resize-none text-white font-mono text-sm"
                />
                
                <div className="mt-8 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="px-6 py-3 rounded-full font-bold text-muted-foreground hover:text-white transition-colors"
                  >
                    Back
                  </button>
                  <button
                    disabled={!jobDescription || jobDescription.length < 10}
                    onClick={() => setCurrentStep(3)}
                    className={`flex items-center px-6 py-3 rounded-full font-bold transition-all ${
                      jobDescription && jobDescription.length >= 10 ? 'bg-primary text-white hover:bg-primary/90 box-glow' : 'bg-white/10 text-white/30 cursor-not-allowed'
                    }`}
                  >
                    Next: Prepare Launch <ChevronRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 flex flex-col items-center justify-center min-h-[400px]"
            >
              {!launching ? (
                <GlassCard className="p-10 max-w-md w-full text-center space-y-6">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 box-glow">
                    <Rocket className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold font-display text-glow">All Systems Go</h2>
                  <div className="text-left bg-surface p-4 rounded-lg border border-white/5 space-y-3 mx-auto">
                    <div className="flex items-center text-sm"><CheckCircle2 className="text-success-light w-4 h-4 mr-2"/> Payload: {file?.name || 'Resume'} ({resumeText?.length} chars)</div>
                    <div className="flex items-center text-sm"><CheckCircle2 className="text-success-light w-4 h-4 mr-2"/> Target: Configured ({jobDescription?.length} chars)</div>
                    <div className="flex items-center text-sm"><CheckCircle2 className="text-success-light w-4 h-4 mr-2"/> Engine: OpenAI GPT-4o Online</div>
                  </div>
                  
                  <div className="pt-4 flex gap-4">
                    <button onClick={() => setCurrentStep(2)} className="w-full px-6 py-4 rounded-full font-bold tracking-wide border border-white/20 hover:bg-white/5">
                      Abort
                    </button>
                    <button 
                      onClick={launchAnalysis}
                      className="w-full px-6 py-4 rounded-full font-black tracking-widest uppercase bg-gradient-primary text-white box-glow hover:scale-105 transition-transform"
                    >
                      Launch
                    </button>
                  </div>
                </GlassCard>
              ) : (
                <div className="flex flex-col items-center justify-center space-y-8">
                  <div className="relative w-48 h-48">
                    <motion.div 
                      className="absolute inset-0 rounded-full border-t-2 border-r-2 border-primary"
                      animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div 
                      className="absolute inset-4 rounded-full border-b-2 border-l-2 border-accent"
                      animate={{ rotate: -360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Rocket className="w-12 h-12 text-primary animate-pulse" />
                    </div>
                  </div>
                  <motion.div
                    key={launchPhase}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="text-xl font-mono text-glow"
                  >
                    {[
                      "Scanning your orbit...",
                      "Mapping constellations...",
                      "Calculating trajectory...",
                      "Landing insights...",
                      "Finalizing coordinates..."
                    ][Math.min(launchPhase, 4)]}
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
