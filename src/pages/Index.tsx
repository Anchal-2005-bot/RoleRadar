import { useState } from "react";
import { Upload, FileText, Brain, BarChart3, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ResumeUpload } from "@/components/ResumeUpload";
import { JobDescriptionInput } from "@/components/JobDescriptionInput";
import { AnalysisDashboard } from "@/components/AnalysisDashboard";

const Index = () => {
  const [uploadedResumes, setUploadedResumes] = useState<any[]>([]);
  const [jobDescription, setJobDescription] = useState("");
  const [currentStep, setCurrentStep] = useState(1);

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
    { number: 1, title: "Upload Resume", active: currentStep >= 1 },
    { number: 2, title: "Job Description", active: currentStep >= 2 },
    { number: 3, title: "Analysis", active: currentStep >= 3 }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-primary-foreground">
        <div className="absolute inset-0 bg-primary/5 backdrop-blur-3xl"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
              AI-Powered Resume Analysis
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Optimize Your Resume for
              <span className="block bg-gradient-to-r from-primary-foreground to-primary-foreground/70 bg-clip-text text-transparent">
                Maximum Impact
              </span>
            </h1>
            <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Get instant feedback on your resume with AI-powered analysis, ATS compatibility scoring, 
              and personalized recommendations to land your dream job.
            </p>
            
            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-4 mb-8">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                    step.active 
                      ? 'bg-primary-foreground text-primary border-primary-foreground' 
                      : 'border-primary-foreground/30 text-primary-foreground/60'
                  }`}>
                    {step.number}
                  </div>
                  <span className={`ml-2 font-medium ${
                    step.active ? 'text-primary-foreground' : 'text-primary-foreground/60'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-12 h-0.5 ml-4 ${
                      steps[index + 1].active ? 'bg-primary-foreground' : 'bg-primary-foreground/30'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-300 border-0">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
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
              </div>
              <ResumeUpload 
                onUpload={(resumes) => {
                  setUploadedResumes(resumes);
                  setCurrentStep(2);
                }}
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
              </div>
              <JobDescriptionInput 
                value={jobDescription}
                onChange={setJobDescription}
                onNext={() => setCurrentStep(3)}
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
              </div>
              <AnalysisDashboard 
                resumes={uploadedResumes}
                jobDescription={jobDescription}
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Index;