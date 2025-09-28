import { useState, useCallback } from "react";
import { Upload, FileText, X, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface ResumeUploadProps {
  onUpload: (resumes: any[]) => void;
}

export const ResumeUpload = ({ onUpload }: ResumeUploadProps) => {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, []);

  const handleFiles = (files: File[]) => {
    const validFiles = files.filter(file => {
      const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      return validTypes.includes(file.type) && file.size <= 10 * 1024 * 1024; // 10MB limit
    });

    if (validFiles.length !== files.length) {
      toast({
        title: "Invalid files detected",
        description: "Only PDF and DOCX files under 10MB are allowed",
        variant: "destructive",
      });
    }

    setUploadedFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const processFiles = async () => {
    if (uploadedFiles.length === 0) return;
    
    setIsProcessing(true);
    
    try {
      const processedResumes = [];
      
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        throw new Error('Authentication required');
      }
      
      for (const file of uploadedFiles) {
        // Upload file to storage with user folder structure
        const filePath = `${user.id}/${Date.now()}-${file.name}`;
        const { error: uploadError } = await supabase.storage
          .from('resumes')
          .upload(filePath, file);

        if (uploadError) {
          throw new Error(`Failed to upload ${file.name}: ${uploadError.message}`);
        }

        // Parse resume content
        console.log('Calling parse-resume function for:', file.name);
        const { data: parseData, error: parseError } = await supabase.functions
          .invoke('parse-resume', {
            body: {
              filename: file.name,
              fileType: file.type.includes('pdf') ? 'pdf' : 'docx',
              fileSize: file.size,
              filePath
            }
          });

        console.log('Parse result:', { parseData, parseError });

        if (parseError) {
          console.error('Parse error details:', parseError);
          throw new Error(`Failed to parse ${file.name}: ${parseError.message}`);
        }

        if (parseData.success) {
          processedResumes.push({
            id: parseData.resume.id,
            name: file.name,
            size: file.size,
            type: file.type,
            extractedData: parseData.resume.parsed_data,
            extractedText: parseData.resume.extracted_text,
            resumeRecord: parseData.resume
          });
        }
      }
      
      onUpload(processedResumes);
      
      toast({
        title: "Resumes processed successfully",
        description: `${processedResumes.length} resume(s) have been analyzed and stored`,
      });
      
    } catch (error: any) {
      console.error('Processing error details:', error);
      toast({
        title: "Processing failed",
        description: error.message || 'Unknown error occurred',
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <Card 
        className={`relative transition-all duration-300 cursor-pointer ${
          isDragging 
            ? 'border-primary bg-primary/5 shadow-glow scale-105 animate-pulse' 
            : 'border-dashed border-2 hover:border-primary/50 hover:bg-card/50 hover:scale-[1.02] shadow-soft hover:shadow-medium'
        }`}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setIsDragging(false);
          }
        }}
      >
        <CardContent 
          className="p-12 text-center"
          onClick={() => document.getElementById('resume-upload')?.click()}
        >
          <div className={`mx-auto w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mb-6 transition-all ${
            isDragging ? 'scale-110 animate-bounce' : 'hover:scale-105 hover:shadow-glow'
          }`}>
            <Upload className={`w-8 h-8 text-primary-foreground transition-all ${
              isDragging ? 'animate-bounce delay-75' : 'group-hover:scale-110'
            }`} />
          </div>
          <h3 className="text-xl font-semibold mb-2">
            {isDragging ? "Drop your resumes here" : "Upload Resume Files"}
          </h3>
          <p className="text-muted-foreground mb-6">
            {isDragging 
              ? "Release to upload your files" 
              : "Drag & drop your PDF or DOCX files, or click to browse"
            }
          </p>
          <input
            type="file"
            multiple
            accept=".pdf,.docx"
            onChange={(e) => handleFiles(Array.from(e.target.files || []))}
            className="hidden"
            id="resume-upload"
          />
          <label htmlFor="resume-upload" className="cursor-pointer">
            <Button 
              variant="outline" 
              className="pointer-events-none hover:scale-105 transition-transform bg-card/50 hover:bg-card/70 border-primary/30 hover:border-primary/50 text-foreground"
              asChild
            >
              <span>Browse Files</span>
            </Button>
          </label>
          <p className="text-sm text-muted-foreground mt-4">
            Supports PDF and DOCX files up to 10MB each
          </p>
        </CardContent>
      </Card>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <Card className="animate-fade-in">
          <CardContent className="p-6">
            <h4 className="font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Uploaded Files ({uploadedFiles.length})
            </h4>
            <div className="space-y-3">
              {uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-card/30 rounded-lg hover:bg-card/50 transition-all duration-200 animate-fade-in hover:scale-[1.01] hover:shadow-soft border border-border/30 hover:border-primary/30">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      {file.type.includes('pdf') ? 'PDF' : 'DOCX'}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                      className="text-destructive hover:text-destructive hover:bg-destructive/20 transition-all hover:scale-110"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex justify-end">
              <Button 
                onClick={processFiles}
                disabled={isProcessing}
                className="bg-gradient-primary hover:opacity-90 hover:scale-105 transition-all shadow-glow disabled:hover:scale-100 disabled:opacity-60"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Process Resumes
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};