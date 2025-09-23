import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  Briefcase, 
  Code, 
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Download,
  BarChart3
} from "lucide-react";

interface AnalysisDashboardProps {
  resumes: any[];
  jobDescription: string;
}

export const AnalysisDashboard = ({ resumes, jobDescription }: AnalysisDashboardProps) => {
  const [selectedResume, setSelectedResume] = useState(0);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  useEffect(() => {
    // Simulate analysis
    const analyzeResumes = async () => {
      setIsAnalyzing(true);
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const mockAnalysis = {
        matchScore: 78,
        atsScore: 85,
        keywordMatches: 12,
        totalKeywords: 20,
        strengths: [
          "Strong technical skills alignment",
          "Relevant work experience",
          "Good ATS formatting"
        ],
        weaknesses: [
          "Missing key certifications",
          "Could improve soft skills mention",
          "Limited quantifiable achievements"
        ],
        recommendations: [
          "Add specific metrics to achievements",
          "Include relevant certifications",
          "Optimize for ATS with better keyword density"
        ],
        skillsAnalysis: {
          matched: ["JavaScript", "React", "TypeScript", "Node.js"],
          missing: ["GraphQL", "AWS", "Docker", "Testing"]
        }
      };
      
      setAnalysisData(mockAnalysis);
      setIsAnalyzing(false);
    };

    analyzeResumes();
  }, [resumes, jobDescription]);

  if (isAnalyzing) {
    return (
      <Card className="shadow-medium">
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-6">
            <div className="w-8 h-8 border-3 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
          </div>
          <h3 className="text-xl font-semibold mb-2">Analyzing Resume...</h3>
          <p className="text-muted-foreground">
            Processing {resumes.length} resume(s) against job requirements
          </p>
        </CardContent>
      </Card>
    );
  }

  const resume = resumes[selectedResume];

  return (
    <div className="space-y-6">
      {/* Resume Selector */}
      {resumes.length > 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Select Resume to Analyze</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 flex-wrap">
              {resumes.map((_, index) => (
                <Button
                  key={index}
                  variant={selectedResume === index ? "default" : "outline"}
                  onClick={() => setSelectedResume(index)}
                >
                  Resume {index + 1}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-gradient-card shadow-soft">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-success" />
              Match Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success mb-2">
              {analysisData?.matchScore}%
            </div>
            <Progress value={analysisData?.matchScore} className="mb-2" />
            <p className="text-sm text-muted-foreground">
              Skills and requirements alignment
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-soft">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-info" />
              ATS Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-info mb-2">
              {analysisData?.atsScore}%
            </div>
            <Progress value={analysisData?.atsScore} className="mb-2" />
            <p className="text-sm text-muted-foreground">
              Applicant Tracking System compatibility
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-soft">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Code className="w-5 h-5 text-warning" />
              Keywords
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning mb-2">
              {analysisData?.keywordMatches}/{analysisData?.totalKeywords}
            </div>
            <Progress value={(analysisData?.keywordMatches / analysisData?.totalKeywords) * 100} className="mb-2" />
            <p className="text-sm text-muted-foreground">
              Job description keyword matches
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analysis */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="recommendations">Tips</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Candidate Info */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Candidate Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{resume.extractedData.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>{resume.extractedData.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{resume.extractedData.phone}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-4 h-4 text-muted-foreground" />
                    <span>{resume.extractedData.education}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-muted-foreground" />
                    <span>{resume.extractedData.experience}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Strengths & Weaknesses */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-success">
                  <CheckCircle className="w-5 h-5" />
                  Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysisData?.strengths.map((strength: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{strength}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-warning">
                  <AlertCircle className="w-5 h-5" />
                  Areas for Improvement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysisData?.weaknesses.map((weakness: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{weakness}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-success">Matched Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {analysisData?.skillsAnalysis.matched.map((skill: string, index: number) => (
                    <Badge key={index} variant="default" className="bg-success text-white">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-warning">Missing Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {analysisData?.skillsAnalysis.missing.map((skill: string, index: number) => (
                    <Badge key={index} variant="outline" className="border-warning text-warning">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="details">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Extracted Resume Content</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {resume.extractedData.skills.map((skill: string, index: number) => (
                      <Badge key={index} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Improvement Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {analysisData?.recommendations.map((rec: string, index: number) => (
                  <li key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Download Report */}
      <Card className="shadow-soft">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold mb-1">Download Analysis Report</h3>
              <p className="text-sm text-muted-foreground">
                Get a comprehensive PDF report with all analysis details
              </p>
            </div>
            <Button className="bg-gradient-primary hover:opacity-90">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};