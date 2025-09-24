import { useState, useEffect } from "react";
import { Upload, FileText, Brain, BarChart3, CheckCircle, LogOut, User as UserIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ResumeUpload } from "@/components/ResumeUpload";
import { JobDescriptionInput } from "@/components/JobDescriptionInput";
import { AnalysisDashboard } from "@/components/AnalysisDashboard";
import { AuthModal } from "@/components/AuthModal";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const { user, loading, signOut, isAuthenticated } = useAuth();
  const [uploadedResumes, setUploadedResumes] = useState<any[]>([]);
  const [jobDescription, setJobDescription] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);

  const features = [
    {
      icon: Upload,
      title: "Smart Upload",
      description: "Upload PDF/DOCX resumes with intelligent parsing"
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Advanced matching against job descriptions"
    },
    {
      icon: BarChart3,
      title: "ATS Score",
      description: "Compatibility scoring for tracking systems"
    },
    {
      icon: CheckCircle,
      title: "Recommendations",
      description: "Actionable feedback for improvements"
    }
  ];

  const steps = [
    { number: 1, title: "Upload Resume", active: currentStep >= 1, completed: currentStep > 1 },
    { number: 2, title: "Job Description", active: currentStep >= 2, completed: currentStep > 2 },
    { number: 3, title: "Analysis", active: currentStep >= 3, completed: false }
  ];

  const handleAuthRequired = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return false;
    }
    return true;
  };

  const handleUploadAttempt = (resumes: any[]) => {
    if (handleAuthRequired()) {
      setUploadedResumes(resumes);
      setCurrentStep(2);
    }
  };

  const handleAnalysisAttempt = () => {
    if (handleAuthRequired()) {
      setCurrentStep(3);
    }
  };

  const goToStep = (step: number) => {
    if (step === 1) {
      setCurrentStep(1);
    } else if (step === 2 && uploadedResumes.length > 0) {
      setCurrentStep(2);
    } else if (step === 3 && uploadedResumes.length > 0 && jobDescription.length >= 50) {
      setCurrentStep(3);
    }
  };

  const resetProcess = () => {
    setUploadedResumes([]);
    setJobDescription("");
    setCurrentStep(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-xl shadow-medium border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 group">
              <div className="relative">
                <Brain className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 w-8 h-8 bg-primary/20 rounded-full blur-lg group-hover:blur-xl transition-all"></div>
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Resume Analyzer
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm bg-card/50 px-3 py-2 rounded-full border border-border/50">
                    <UserIcon className="w-4 h-4 text-secondary" />
                    <span className="text-muted-foreground">
                      {user?.email}
                    </span>
                  </div>
                  <Button variant="outline" size="sm" onClick={signOut} className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Button onClick={() => setShowAuthModal(true)} className="bg-gradient-primary hover:opacity-90 hover:scale-105 transition-all">
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-background hero-pattern overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
        <div className="absolute inset-0 network-bg opacity-30"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 bg-secondary/20 text-secondary border-secondary/30 hover:bg-secondary/30 transition-colors">
              AI-Powered Resume Analysis
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Optimize Your Resume for
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Maximum Impact
              </span>
            </h1>
            <p className="text-xl mb-8 text-muted-foreground max-w-2xl mx-auto">
              Get instant feedback on your resume with AI-powered analysis, ATS compatibility scoring, 
              and personalized recommendations to land your dream job.
            </p>
            
            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-4 mb-8">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <button
                    onClick={() => goToStep(step.number)}
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all hover:scale-105 ${
                      step.completed
                        ? 'bg-secondary text-secondary-foreground border-secondary shadow-glow'
                        : step.active 
                        ? 'bg-primary text-primary-foreground border-primary shadow-glow' 
                        : 'border-muted-foreground/30 text-muted-foreground/60 hover:border-primary/50'
                    }`}
                  >
                    {step.completed ? <CheckCircle className="w-5 h-5" /> : step.number}
                  </button>
                  <span className={`ml-2 font-medium ${
                    step.active ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-0.5 ml-4 transition-all ${
                      steps[index + 1].active ? 'bg-primary' : 'bg-muted-foreground/30'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card/30 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/2 to-transparent"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-card shadow-soft hover:shadow-glow transition-all duration-300 border border-border/50 hover:border-primary/30 group">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-glow">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Analysis Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          {currentStep === 1 && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">Upload Your Resume</h2>
                <p className="text-muted-foreground text-lg">
                  Upload your resume in PDF or DOCX format to get started
                </p>
                {uploadedResumes.length > 0 && (
                  <Button 
                    onClick={resetProcess}
                    variant="outline" 
                    className="mt-4"
                  >
                    Start Over
                  </Button>
                )}
              </div>
              <ResumeUpload 
                onUpload={handleUploadAttempt}
              />
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">Job Description</h2>
                <p className="text-muted-foreground text-lg">
                  Paste the job description to match your resume against
                </p>
                <div className="flex gap-2 justify-center mt-4">
                  <Button 
                    onClick={() => setCurrentStep(1)}
                    variant="outline"
                    className="hover:bg-primary/10 hover:text-primary hover:border-primary/50"
                  >
                    ← Back to Upload
                  </Button>
                  {jobDescription.length >= 50 && (
                    <Button 
                      onClick={resetProcess}
                      variant="outline"
                      className="hover:bg-secondary/10 hover:text-secondary hover:border-secondary/50"
                    >
                      Start Over
                    </Button>
                  )}
                </div>
              </div>
              <JobDescriptionInput 
                value={jobDescription}
                onChange={setJobDescription}
                onNext={handleAnalysisAttempt}
              />
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">Resume Analysis</h2>
                <p className="text-muted-foreground text-lg">
                  Comprehensive analysis and recommendations
                </p>
                <div className="flex gap-2 justify-center mt-4">
                  <Button 
                    onClick={() => setCurrentStep(2)}
                    variant="outline"
                    className="hover:bg-primary/10 hover:text-primary hover:border-primary/50"
                  >
                    ← Edit Job Description
                  </Button>
                  <Button 
                    onClick={resetProcess}
                    variant="outline"
                    className="hover:bg-secondary/10 hover:text-secondary hover:border-secondary/50"
                  >
                    Start New Analysis
                  </Button>
                </div>
              </div>
              <AnalysisDashboard 
                resumes={uploadedResumes}
                jobDescription={jobDescription}
              />
            </div>
          )}
        </div>
      </section>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={() => {
          // Refresh user state is handled by useAuth hook
        }}
      />
    </div>
  );
};

export default Index;