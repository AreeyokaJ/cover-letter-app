import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { CompanyValues, CompatibilityScore } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { resumeText, jobDescription } = await request.json();

    if (!resumeText || !jobDescription) {
      return NextResponse.json(
        { error: 'Resume and job description are required' },
        { status: 400 }
      );
    }

    // Step 1: Extract company name from job description
    const company = await extractCompanyName(jobDescription);

    // Step 2: Research company values
    const companyValues = await researchCompanyValues(company, jobDescription);

    // Step 3: Generate cover letter
    const coverLetter = await generateCoverLetter(
      resumeText,
      jobDescription,
      companyValues
    );

    // Step 4: Generate compatibility score
    const compatibilityScore = await generateCompatibilityScore(
      resumeText,
      jobDescription
    );

    return NextResponse.json({
      coverLetter,
      compatibilityScore,
      companyValues,
      company,
    });
  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate cover letter and compatibility score' },
      { status: 500 }
    );
  }
}

async function extractCompanyName(jobDescription: string): Promise<string> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'Extract the company name from the job description. Return only the company name, nothing else.',
      },
      {
        role: 'user',
        content: jobDescription,
      },
    ],
    temperature: 0.3,
  });

  return completion.choices[0].message.content?.trim() || 'Unknown Company';
}

async function researchCompanyValues(
  company: string,
  jobDescription: string
): Promise<CompanyValues> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: `You are a company research expert. Based on the company name and job description, identify the company's core values, mission, and culture. Use your knowledge about the company if you know it, and infer from the job description.
        
Return a JSON object with the following structure:
{
  "values": ["value1", "value2", "value3"],
  "mission": "company mission statement or summary",
  "culture": "description of company culture"
}`,
      },
      {
        role: 'user',
        content: `Company: ${company}\n\nJob Description:\n${jobDescription}`,
      },
    ],
    temperature: 0.5,
    response_format: { type: 'json_object' },
  });

  const content = completion.choices[0].message.content || '{}';
  return JSON.parse(content);
}

async function generateCoverLetter(
  resumeText: string,
  jobDescription: string,
  companyValues: CompanyValues
): Promise<string> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: `You are an expert cover letter writer. Generate a compelling, personalized cover letter that:
1. Highlights relevant experience from the resume that matches the job requirements
2. Demonstrates understanding of and alignment with the company's values: ${companyValues.values.join(', ')}
3. Shows genuine enthusiasm for the role and company
4. Is professional yet personable
5. Is concise (about 3-4 paragraphs)
6. Naturally incorporates the company's mission and values without being too obvious

The cover letter should be formatted properly with greeting, body paragraphs, and closing.`,
      },
      {
        role: 'user',
        content: `Resume:\n${resumeText}\n\nJob Description:\n${jobDescription}\n\nCompany Values:\n${JSON.stringify(companyValues, null, 2)}`,
      },
    ],
    temperature: 0.7,
  });

  return completion.choices[0].message.content || '';
}

async function generateCompatibilityScore(
  resumeText: string,
  jobDescription: string
): Promise<CompatibilityScore> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: `You are an expert recruiter and career advisor. Analyze the compatibility between a candidate's resume and a job description. 

Provide a detailed compatibility analysis with:
1. Overall compatibility score (0-100)
2. Breakdown of different aspects:
   - skillsMatch: How well the candidate's skills match the job requirements (0-100)
   - experienceMatch: How well their experience aligns (0-100)
   - culturalFit: Likelihood of cultural fit based on resume indicators (0-100)
   - overallFit: Overall likelihood of being a strong candidate (0-100)
3. Key strengths: What makes this candidate stand out for this role
4. Gaps: What's missing or could be improved
5. Recommendation: Interview likelihood and advice

Return ONLY a valid JSON object with this exact structure:
{
  "score": number,
  "breakdown": {
    "skillsMatch": number,
    "experienceMatch": number,
    "culturalFit": number,
    "overallFit": number
  },
  "strengths": ["strength1", "strength2", "strength3"],
  "gaps": ["gap1", "gap2"],
  "recommendation": "detailed recommendation text"
}`,
      },
      {
        role: 'user',
        content: `Resume:\n${resumeText}\n\nJob Description:\n${jobDescription}`,
      },
    ],
    temperature: 0.5,
    response_format: { type: 'json_object' },
  });

  const content = completion.choices[0].message.content || '{}';
  return JSON.parse(content);
}
