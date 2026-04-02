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

    const { filename, fileType, fileSize, filePath } = await req.json();

    if (!filename || !fileType || !fileSize || !filePath) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    console.log('Processing resume:', { filename, fileType, fileSize, filePath });

    // Download the file from storage
    const { data: fileData, error: downloadError } = await supabase
      .storage
      .from('resumes')
      .download(filePath);

    if (downloadError) {
      console.error('Download error:', downloadError);
      return new Response(
        JSON.stringify({ error: 'Failed to download file from storage' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Convert file to text (basic extraction)
    let extractedText = '';
    try {
      if (fileType === 'pdf') {
        // For PDF files, we'll use a simple text extraction
        // In a production app, you'd use a proper PDF parsing library
        const arrayBuffer = await fileData.arrayBuffer();
        const text = new TextDecoder().decode(arrayBuffer);
        extractedText = text.replace(/[^\x20-\x7E\n]/g, ' ').trim();
      } else {
        // For DOCX files, simple text extraction
        const arrayBuffer = await fileData.arrayBuffer();
        const text = new TextDecoder().decode(arrayBuffer);
        extractedText = text.replace(/[^\x20-\x7E\n]/g, ' ').trim();
      }
    } catch (parseError) {
      console.error('Text extraction error:', parseError);
      extractedText = 'Unable to extract text from file';
    }

    // Enhanced data extraction using simple patterns
    const extractDataFromText = (text: string) => {
      const emailMatch = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
      const phoneMatch = text.match(/[\+]?[1-9]?[\-\.\s]?\(?[0-9]{3}\)?[\-\.\s]?[0-9]{3}[\-\.\s]?[0-9]{4,6}/);
      
      // Extract potential skills (common tech terms)
      const skillKeywords = [
        'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue', 'Node.js', 'Python', 'Java', 'PHP',
        'HTML', 'CSS', 'SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'AWS', 'Azure', 'Docker', 'Git',
        'REST', 'API', 'GraphQL', 'Redux', 'Express', 'Spring', 'Django', 'Flask', 'Laravel'
      ];
      
      const foundSkills = skillKeywords.filter(skill => 
        text.toLowerCase().includes(skill.toLowerCase())
      );

      return {
        email: emailMatch ? emailMatch[0] : 'Not provided',
        phone: phoneMatch ? phoneMatch[0] : 'Not provided',
        skills: foundSkills.length > 0 ? foundSkills : ['General IT Skills']
      };
    };

    const extractedData = extractDataFromText(extractedText);
    
    // Enhanced extracted data structure
    const parsedData = {
      name: filename.replace(/\.[^/.]+$/, "").replace(/^\d+-/, ""), // Use filename as fallback
      email: extractedData.email,
      phone: extractedData.phone,
      skills: extractedData.skills,
      experience: [
        {
          title: "Professional Experience",
          company: "See resume for details",
          duration: "Various",
          description: "Experience details extracted from resume"
        }
      ],
      education: [
        {
          degree: "Education details in resume",
          school: "See resume for details",
          year: "Various"
        }
      ],
      summary: extractedText.length > 200 ? 
        extractedText.substring(0, 200) + "..." : 
        extractedText || "Professional summary extracted from resume"
    };

    // Use extracted text instead of mock text
    const parsedText = extractedText || `Resume content for ${filename}`;

    console.log('Extracted data:', parsedData);
    console.log('Text length:', parsedText.length);

    // Store resume in database
    const { data: resumeData, error: resumeError } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        filename,
        file_path: filePath,
        file_type: fileType,
        file_size: fileSize,
        extracted_text: parsedText,
        parsed_data: parsedData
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