import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Get auth header
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        { 
          status: 401, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    // Get user from auth header
    const jwt = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(jwt);
    
    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'Invalid authentication' }),
        { 
          status: 401, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    const { filename, fileType, fileSize } = await req.json();

    if (!filename || !fileType || !fileSize) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // For demo purposes, we'll return mock parsed data
    // In a real implementation, you would:
    // 1. Download the file from storage
    // 2. Parse it using appropriate libraries (pdf-parse for PDFs, etc.)
    // 3. Extract structured data using AI or regex patterns
    
    const mockExtractedData = {
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+1 (555) 123-4567",
      skills: [
        "JavaScript", "TypeScript", "React", "Node.js", "Python", 
        "AWS", "Docker", "Git", "SQL", "REST APIs"
      ],
      experience: [
        {
          title: "Senior Software Engineer",
          company: "TechCorp Inc.",
          duration: "2021 - Present",
          description: "Led development of web applications using React and Node.js"
        },
        {
          title: "Software Engineer",
          company: "StartupXYZ",
          duration: "2019 - 2021",
          description: "Developed and maintained full-stack applications"
        }
      ],
      education: [
        {
          degree: "Bachelor of Science in Computer Science",
          school: "University of Technology",
          year: "2019"
        }
      ],
      summary: "Experienced software engineer with 5+ years of experience in full-stack development, specializing in React, Node.js, and cloud technologies."
    };

    const mockParsedText = `
    John Doe
    Senior Software Engineer
    john.doe@example.com | +1 (555) 123-4567

    PROFESSIONAL SUMMARY
    Experienced software engineer with 5+ years of experience in full-stack development, specializing in React, Node.js, and cloud technologies.

    TECHNICAL SKILLS
    • Programming Languages: JavaScript, TypeScript, Python
    • Frontend: React, HTML5, CSS3, Responsive Design
    • Backend: Node.js, Express, REST APIs
    • Database: SQL, PostgreSQL, MongoDB
    • Cloud & DevOps: AWS, Docker, Git, CI/CD

    PROFESSIONAL EXPERIENCE
    Senior Software Engineer | TechCorp Inc. | 2021 - Present
    • Led development of web applications using React and Node.js
    • Implemented responsive designs and optimized performance
    • Collaborated with cross-functional teams to deliver projects on time

    Software Engineer | StartupXYZ | 2019 - 2021
    • Developed and maintained full-stack applications
    • Worked with modern web technologies and frameworks
    • Contributed to architecture decisions and code reviews

    EDUCATION
    Bachelor of Science in Computer Science
    University of Technology | 2019
    `;

    // Store resume in database
    const { data: resumeData, error: resumeError } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        filename,
        file_path: `${user.id}/${filename}`,
        file_type: fileType,
        file_size: fileSize,
        extracted_text: mockParsedText.trim(),
        parsed_data: mockExtractedData
      })
      .select()
      .single();

    if (resumeError) {
      console.error('Database error:', resumeError);
      return new Response(
        JSON.stringify({ error: 'Failed to store resume data' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        resume: resumeData
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Error in parse-resume function:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});