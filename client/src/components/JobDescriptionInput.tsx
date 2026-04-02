import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
}

export const JobDescriptionInput = ({ value, onChange, onNext }: JobDescriptionInputProps) => {
  const [keywordCount, setKeywordCount] = useState(0);

  const handleInputChange = (text: string) => {
    onChange(text);
    // Simple keyword extraction for demo
    const keywords = text.toLowerCase().match(/\b\w{3,}\b/g) || [];
    const uniqueKeywords = [...new Set(keywords)].length;
    setKeywordCount(uniqueKeywords);
  };

  const sampleJobs = [
    {
      title: "Senior Frontend Developer",
      description: "React, TypeScript, JavaScript, HTML, CSS, Node.js, GraphQL, REST APIs, Git, Agile, responsive design, testing, debugging, performance optimization"
    },
    {
      title: "Full Stack Engineer", 
      description: "Python, Django, React, PostgreSQL, AWS, Docker, Kubernetes, microservices, CI/CD, testing, monitoring, scalability"
    },
    {
      title: "Data Scientist",
      description: "Python, R, SQL, machine learning, statistics, data visualization, pandas, scikit-learn, TensorFlow, Jupyter, analytics, modeling"
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="shadow-medium">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Job Description
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Paste the job description here to analyze how well the resume matches the requirements..."
            value={value}
            onChange={(e) => handleInputChange(e.target.value)}
            className="min-h-[200px] resize-none"
          />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="secondary">
                {keywordCount} keywords detected
              </Badge>
              <Badge variant="outline">
                {value.length} characters
              </Badge>
            </div>
            
            <Button 
              onClick={onNext}
              disabled={value.length < 50}
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 hover:scale-105 transition-all shadow-glow"
            >
              Analyze Resume
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sample Job Descriptions */}
      <Card className="bg-muted/30 hover:bg-muted/40 transition-colors">
        <CardHeader>
          <CardTitle className="text-lg">Sample Job Descriptions</CardTitle>
          <p className="text-sm text-muted-foreground">
            Click on any sample to try it out, or paste your own job description above
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {sampleJobs.map((job, index) => (
              <div key={index} className="p-4 bg-card rounded-lg border hover:border-primary/50 transition-all hover:shadow-soft cursor-pointer group"
                   onClick={() => handleInputChange(job.description)}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium mb-2 group-hover:text-primary transition-colors">{job.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {job.description}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleInputChange(job.description);
                    }}
                    className="ml-4 opacity-0 group-hover:opacity-100 transition-all hover:bg-secondary/10 hover:text-secondary hover:border-secondary/50"
                  >
                    Use Sample
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};