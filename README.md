# Cover Letter & Job Compatibility App v2.0

🎉 **NEW FEATURES:** User Authentication, Editable Cover Letters, PDF Export!

## What's New in v2.0

✅ **User Authentication** - Sign in with email/password or Google  
✅ **Editable Cover Letters** - Edit AI-generated letters before using  
✅ **PDF Export** - Download professional PDFs  
✅ **Auto-Save** - Applications saved to your account when logged in  

## Quick Start

```bash
cd cover-letter-app-v2
npm install
npm run setup-pdf  # Install Python PDF dependencies
cp .env.local.example .env.local
# Add your OpenAI + Firebase keys to .env.local
npm run dev
```

Visit: http://localhost:3000

## Setup Requirements

1. **Node.js 18+** and **Python 3.8+**
2. **OpenAI API Key** - https://platform.openai.com/api-keys
3. **Firebase Project** with:
   - Authentication enabled (Email + Google)
   - Firestore Database created
   - Web app configuration

## Features

📄 Upload resume (PDF, DOCX, TXT)  
📝 Paste job description  
🤖 AI-powered analysis with company values research  
✏️ **NEW:** Edit cover letters in real-time  
📊 Interview likelihood score with detailed breakdown  
📥 **NEW:** Export as professional PDF  
👤 **NEW:** User authentication  
💾 **NEW:** Save applications to your account  

## Environment Variables

Create `.env.local` with:

```env
# OpenAI (Required)
OPENAI_API_KEY=sk-your-key-here

# Firebase (Required for v2)
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Using the App

1. **Sign In** (optional but recommended) - Click "Sign In" and create account or sign in with Google
2. **Upload Resume** - Drag & drop or click to upload
3. **Paste Job Description** - Include company name for best results
4. **Generate** - Click the button and wait for AI magic
5. **Edit** (NEW) - Click "Edit" button to modify the cover letter
6. **Export PDF** (NEW) - Click "Export PDF" for a professional document

## PDF Export Setup

The PDF export requires Python:

```bash
# Run this once
npm run setup-pdf

# Or manually
pip3 install reportlab --break-system-packages
```

## Firebase Setup

1. Create Firebase project: https://console.firebase.google.com/
2. Enable **Authentication** → Email/Password + Google
3. Create **Firestore Database** (production or test mode)
4. Get web app config from Project Settings
5. Add config to `.env.local`

## Deployment to Vercel

```bash
vercel
```

Add environment variables in Vercel dashboard. Python is supported automatically!

## Troubleshooting

**PDF Export fails:**
- Ensure Python 3 is installed: `python3 --version`
- Run: `npm run setup-pdf`

**Authentication issues:**
- Check Firebase env variables have `NEXT_PUBLIC_` prefix
- Verify Email/Google providers are enabled in Firebase Console

**API errors:**
- Verify OpenAI API key and account has credits
- Check Firebase project is set up correctly

## Tech Stack

Next.js 14 • TypeScript • Firebase Auth & Firestore • OpenAI GPT-4 • Framer Motion • Tailwind CSS • reportlab (Python)

## Cost

- OpenAI: ~$0.03-0.05 per generation
- Firebase: Free tier is sufficient for personal use

---

**v2.0** - Built with ❤️ by enhancing with Authentication, Editing, and PDF Export!
