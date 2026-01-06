#!/usr/bin/env python3
"""
Generate a professional cover letter PDF using reportlab
"""
import sys
import argparse
from io import BytesIO
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.enums import TA_LEFT, TA_RIGHT, TA_CENTER
from reportlab.lib import colors
from datetime import datetime

def create_cover_letter_pdf(cover_letter, company, score):
    """Generate a professional cover letter PDF"""
    
    # Create PDF in memory
    buffer = BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=letter,
        rightMargin=72,
        leftMargin=72,
        topMargin=72,
        bottomMargin=72
    )
    
    # Container for the 'Flowable' objects
    elements = []
    
    # Define styles
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=colors.HexColor('#f0710b'),
        spaceAfter=12,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    subtitle_style = ParagraphStyle(
        'CustomSubtitle',
        parent=styles['Normal'],
        fontSize=11,
        textColor=colors.HexColor('#6b7280'),
        spaceAfter=20,
        alignment=TA_CENTER,
        fontName='Helvetica'
    )
    
    body_style = ParagraphStyle(
        'CustomBody',
        parent=styles['Normal'],
        fontSize=11,
        leading=16,
        textColor=colors.HexColor('#1a1a1a'),
        spaceAfter=12,
        alignment=TA_LEFT,
        fontName='Helvetica'
    )
    
    # Header
    title = Paragraph(f"Cover Letter - {company}", title_style)
    elements.append(title)
    
    # Date and score
    date_str = datetime.now().strftime("%B %d, %Y")
    subtitle = Paragraph(
        f"Generated on {date_str} • Interview Likelihood: {score}%",
        subtitle_style
    )
    elements.append(subtitle)
    elements.append(Spacer(1, 0.3*inch))
    
    # Cover letter content - split by paragraphs
    paragraphs = cover_letter.split('\n\n')
    
    for para in paragraphs:
        if para.strip():
            # Clean up the text
            text = para.strip().replace('\n', '<br/>')
            p = Paragraph(text, body_style)
            elements.append(p)
            elements.append(Spacer(1, 0.15*inch))
    
    # Footer with score breakdown (if score provided)
    if score and int(score) > 0:
        elements.append(Spacer(1, 0.5*inch))
        
        # Horizontal line
        from reportlab.platypus import HRFlowable
        elements.append(HRFlowable(
            width="100%",
            thickness=1,
            color=colors.HexColor('#e5e7eb'),
            spaceBefore=10,
            spaceAfter=10
        ))
        
        footer_style = ParagraphStyle(
            'Footer',
            parent=styles['Normal'],
            fontSize=9,
            textColor=colors.HexColor('#6b7280'),
            alignment=TA_CENTER,
            fontName='Helvetica-Oblique'
        )
        
        footer = Paragraph(
            f"This cover letter was generated using AI-powered analysis. Interview Likelihood Score: {score}%",
            footer_style
        )
        elements.append(footer)
    
    # Build PDF
    doc.build(elements)
    
    # Get PDF data
    pdf_data = buffer.getvalue()
    buffer.close()
    
    return pdf_data

def main():
    parser = argparse.ArgumentParser(description='Generate cover letter PDF')
    parser.add_argument('--cover-letter', required=True, help='Cover letter text')
    parser.add_argument('--company', default='Application', help='Company name')
    parser.add_argument('--score', default='0', help='Compatibility score')
    
    args = parser.parse_args()
    
    # Generate PDF
    pdf_data = create_cover_letter_pdf(
        args.cover_letter,
        args.company,
        args.score
    )
    
    # Write to stdout (binary mode)
    sys.stdout.buffer.write(pdf_data)

if __name__ == '__main__':
    main()
