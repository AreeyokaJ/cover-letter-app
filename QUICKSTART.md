# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Create Environment File
```bash
cp .env.local.example .env.local
```

### Step 3: Add Your OpenAI API Key

Edit `.env.local` and add your OpenAI API key:
```env
OPENAI_API_KEY=sk-your-key-here
```

**Get your API key:** https://platform.openai.com/api-keys

### Step 4: Run the App
```bash
npm run dev
```

Visit: http://localhost:3000

## 📋 That's it! You're ready to go.

### Optional: Firebase Setup (for future features)

Firebase is not required for V1, but you can set it up now for future features like saving application history:

1. Create a Firebase project: https://console.firebase.google.com/
2. Enable Firestore Database
3. Get your config from Project Settings
4. Add Firebase config to `.env.local`

## 🎯 How to Use

1. Upload your resume (PDF, DOCX, or TXT)
2. Paste the job description
3. Click "Generate Cover Letter & Score"
4. Review your results:
   - Interview likelihood score
   - Personalized cover letter
   - Company values research
   - Strengths and gaps

## 💡 Tips

- Include the company name in the job description for better results
- More detailed resumes = better cover letters
- The app works best with complete job descriptions

## ⚠️ Important Notes

- **API Costs:** Each generation costs ~$0.03-0.05 in OpenAI credits
- **Keep your API key secure:** Never commit `.env.local` to git
- **Rate Limits:** OpenAI has rate limits; don't spam the generate button

## 🐛 Common Issues

**"Failed to parse PDF"**
→ Try converting to DOCX or TXT

**"OpenAI API Error"**
→ Check your API key and account credits

**Module errors**
→ Delete `node_modules` and run `npm install` again

## 📚 Next Steps

Once you're comfortable with the app:
1. Customize the UI in `/src/app/page.tsx`
2. Modify prompts in `/src/app/api/generate/route.ts`
3. Add more features (see README for ideas)
4. Deploy to Vercel for free hosting

Enjoy! 🎉
