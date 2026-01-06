import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { coverLetter, company, compatibilityScore } = await request.json();

    if (!coverLetter) {
      return NextResponse.json(
        { error: 'Cover letter content is required' },
        { status: 400 }
      );
    }

    // Call Python script to generate PDF
    const { spawn } = require('child_process');
    const path = require('path');
    
    const scriptPath = path.join(process.cwd(), 'scripts', 'generate_pdf.py');
    
    return new Promise((resolve, reject) => {
      const python = spawn('python3', [
        scriptPath,
        '--cover-letter', coverLetter,
        '--company', company || 'Application',
        '--score', compatibilityScore?.score?.toString() || '0'
      ]);

      let pdfBuffer: Buffer[] = [];
      let errorOutput = '';

      python.stdout.on('data', (data: Buffer) => {
        pdfBuffer.push(data);
      });

      python.stderr.on('data', (data: Buffer) => {
        errorOutput += data.toString();
      });

      python.on('close', (code: number) => {
        if (code !== 0) {
          console.error('Python script error:', errorOutput);
          resolve(NextResponse.json(
            { error: 'Failed to generate PDF' },
            { status: 500 }
          ));
          return;
        }

        const pdf = Buffer.concat(pdfBuffer);
        
        resolve(new NextResponse(pdf, {
          headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="cover-letter-${company || 'application'}.pdf"`,
          },
        }));
      });
    });
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    );
  }
}
