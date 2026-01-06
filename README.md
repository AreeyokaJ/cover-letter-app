# Cover Letter & Job Compatibility App

An AI-powered web application that generates personalized cover letters and provides job compatibility scores based on your resume and job descriptions.

## Features

✨ **Core Features:**
- 📄 Upload resume (PDF, DOCX, TXT)
- 📝 Paste job description
- 🤖 AI-powered company values research
- ✍️ Generate personalized cover letters incorporating company values
- 📊 Interview likelihood score with detailed breakdown
- 💪 Skills match analysis
- 🎯 Strengths and gaps identification

## Tech Stack

- **Frontend:** Next.js 14, React, TypeScript
- **Styling:** Tailwind CSS, Framer Motion
- **Backend:** Next.js API Routes
- **AI:** OpenAI GPT-4
- **Database:** Firebase Firestore
- **File Parsing:** pdf-parse, mammoth
- **Deployment:** Vercel (recommended)

## Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- npm or yarn package manager
- OpenAI API key
- Firebase project (for future features like saving history)

## Setup Instructions

### 1. Clone and Install

```bash
# Navigate to the project directory
cd cover-letter-app

# Install dependencies
npm install
```

### 2. Set up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your keys:

```env
# OpenAI API Key (Required)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Firebase Configuration (Optional for V1, required for future features)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Get Your OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste it into `.env.local`

**Important:** Keep your API key secure and never commit it to version control!

### 4. Set up Firebase (Optional for V1)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing one
3. Enable Firestore Database
4. Get your Firebase config from Project Settings
5. Add the config values to `.env.local`

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Upload Your Resume**
   - Click or drag-and-drop your resume file
   - Supported formats: PDF, DOCX, TXT

2. **Paste Job Description**
   - Copy the full job description including company info
   - Include job title, requirements, responsibilities

3. **Generate**
   - Click "Generate Cover Letter & Score"
   - Wait for AI to analyze and generate results

4. **Review Results**
   - View your interview likelihood score
   - See detailed breakdown of skills match, experience, and cultural fit
   - Read your personalized cover letter
   - Copy the cover letter to use in your application

## Project Structure

```
cover-letter-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate/         # Main AI generation endpoint
│   │   │   ├── parse-pdf/        # PDF parsing endpoint
│   │   │   └── parse-docx/       # DOCX parsing endpoint
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Main page
│   ├── components/
│   │   ├── FileUpload.tsx        # Resume upload component
│   │   ├── JobDescriptionInput.tsx
│   │   └── Results.tsx           # Results display
│   ├── lib/
│   │   ├── firebase.ts           # Firebase config
│   │   └── fileParser.ts         # File parsing utilities
│   └── types/
│       └── index.ts              # TypeScript types
├── .env.local.example            # Environment variables template
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind configuration
└── package.json                  # Dependencies
```

## API Endpoints

### POST `/api/generate`

Generates cover letter and compatibility score.

**Request Body:**
```json
{
  "resumeText": "string",
  "jobDescription": "string"
}
```

**Response:**
```json
{
  "coverLetter": "string",
  "compatibilityScore": {
    "score": 85,
    "breakdown": {
      "skillsMatch": 90,
      "experienceMatch": 85,
      "culturalFit": 80,
      "overallFit": 85
    },
    "strengths": ["..."],
    "gaps": ["..."],
    "recommendation": "..."
  },
  "companyValues": {
    "values": ["..."],
    "mission": "...",
    "culture": "..."
  },
  "company": "Company Name"
}
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

```bash
# Or use Vercel CLI
npm install -g vercel
vercel
```

## Future Enhancements

Planned features for future versions:
- 📚 Save application history to Firebase
- 📄 PDF export for cover letters
- 🎨 Multiple cover letter templates
- 📊 Application tracking dashboard
- 💡 Resume optimization suggestions
- 🎯 Key talking points for interviews
- 📈 Skills gap analysis
- 💰 Salary insights

## Cost Considerations

This app uses OpenAI's API which has associated costs:
- GPT-4 Turbo: ~$0.01 per generation (varies based on length)
- Estimate: ~$0.03-0.05 per full cover letter generation

**Tips to reduce costs:**
- Use GPT-3.5-turbo instead of GPT-4 (change model in `/api/generate/route.ts`)
- Implement rate limiting
- Add caching for common job descriptions

## Troubleshooting

### "Failed to parse PDF"
- Ensure the PDF is text-based, not scanned images
- Try converting to DOCX or TXT

### "OpenAI API Error"
- Check if your API key is valid
- Verify you have credits in your OpenAI account
- Check if you've exceeded rate limits

### "Module not found" errors
- Run `npm install` again
- Delete `node_modules` and `.next` folder, then reinstall

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For questions or issues:
1. Check the troubleshooting section
2. Review OpenAI and Firebase documentation
3. Open an issue on GitHub

---

Built with ❤️ using Next.js, TypeScript, and OpenAI
