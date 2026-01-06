export async function parseResumeFile(file: File): Promise<string> {
  const fileType = file.type;
  
  if (fileType === 'application/pdf') {
    return await parsePDF(file);
  } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return await parseDOCX(file);
  } else if (fileType === 'text/plain') {
    return await file.text();
  } else {
    throw new Error('Unsupported file type. Please upload PDF, DOCX, or TXT file.');
  }
}

async function parsePDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  
  // For browser environment, we'll use a client-side PDF parser
  // Note: This is a simplified version. In production, you might want to use pdf.js
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('/api/parse-pdf', {
    method: 'POST',
    body: formData,
  });
  
  if (!response.ok) {
    throw new Error('Failed to parse PDF');
  }
  
  const data = await response.json();
  return data.text;
}

async function parseDOCX(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('/api/parse-docx', {
    method: 'POST',
    body: formData,
  });
  
  if (!response.ok) {
    throw new Error('Failed to parse DOCX');
  }
  
  const data = await response.json();
  return data.text;
}

export function validateResumeText(text: string): boolean {
  // Basic validation - check if resume has minimum length and common resume sections
  if (text.length < 100) {
    return false;
  }
  
  const resumeKeywords = ['experience', 'education', 'skills', 'work', 'employment', 'university', 'college'];
  const lowerText = text.toLowerCase();
  
  return resumeKeywords.some(keyword => lowerText.includes(keyword));
}
