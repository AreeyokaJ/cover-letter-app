'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FileUpload from '@/components/FileUpload';
import JobDescriptionInput from '@/components/JobDescriptionInput';
import Results from '@/components/Results';
import AuthModal from '@/components/AuthModal';
import { parseResumeFile, validateResumeText } from '@/lib/fileParser';
import { CompatibilityScore, CompanyValues } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function Home() {
  const { user, logOut } = useAuth();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState<string>('');
  const [jobDescription, setJobDescription] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [results, setResults] = useState<{
    coverLetter: string;
    compatibilityScore: CompatibilityScore;
    companyValues?: CompanyValues;
    company?: string;
  } | null>(null);

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setError('');
    
    try {
      const text = await parseResumeFile(file);
      
      if (!validateResumeText(text)) {
        setError('The uploaded file doesn\'t appear to be a valid resume. Please check the content.');
        return;
      }
      
      setResumeText(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse resume file');
      setSelectedFile(null);
    }
  };

  const saveToFirebase = async (data: any) => {
    if (!user) return;

    try {
      await addDoc(collection(db, 'applications'), {
        userId: user.uid,
        userEmail: user.email,
        resumeFileName: selectedFile?.name,
        jobDescription,
        company: data.company,
        coverLetter: data.coverLetter,
        compatibilityScore: data.compatibilityScore,
        companyValues: data.companyValues,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Error saving to Firebase:', error);
    }
  };

  const handleGenerate = async () => {
    if (!resumeText || !jobDescription) {
      setError('Please upload a resume and provide a job description');
      return;
    }

    setIsLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText,
          jobDescription,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate cover letter and score');
      }

      const data = await response.json();
      setResults(data);

      // Save to Firebase if user is logged in
      if (user) {
        await saveToFirebase(data);
      }
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const canGenerate = resumeText && jobDescription && !isLoading;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/30 to-white">
      {/* Auth Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <AuthModal onClose={() => setShowAuthModal(false)} />
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-display font-bold text-gray-900">
                  Cover Letter Generator
                </h1>
                <p className="text-sm text-gray-600">AI-powered job application assistant</p>
              </div>
            </div>

            {/* User Menu */}
            <div>
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="text-right hidden md:block">
                    <p className="text-sm font-medium text-gray-900">{user.email}</p>
                    <p className="text-xs text-gray-500">Signed in</p>
                  </div>
                  <button
                    onClick={logOut}
                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-6 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-lg font-medium transition-all shadow-sm"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Rest of the component continues... */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Land Your Dream Job with{' '}
            <span className="text-gradient">AI-Powered</span> Cover Letters
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Upload your resume, paste a job description, and get a personalized cover letter 
            plus an interview likelihood score in seconds.
          </p>
          {!user && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 max-w-2xl mx-auto">
              <p className="text-sm text-blue-800">
                <strong>💡 Tip:</strong> Sign in to save your applications and access them anytime!
              </p>
            </div>
          )}
        </motion.div>

        <div className="space-y-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary-500 text-white flex items-center justify-center font-bold text-lg">
                1
              </div>
              <h3 className="text-2xl font-display font-semibold text-gray-900">
                Upload Your Resume
              </h3>
            </div>
            <FileUpload
              onFileSelect={handleFileSelect}
              selectedFile={selectedFile}
              isLoading={isLoading}
            />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary-500 text-white flex items-center justify-center font-bold text-lg">
                2
              </div>
              <h3 className="text-2xl font-display font-semibold text-gray-900">
                Paste Job Description
              </h3>
            </div>
            <JobDescriptionInput
              value={jobDescription}
              onChange={setJobDescription}
              isLoading={isLoading}
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <p className="text-red-800 font-medium">{error}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-center">
            <motion.button
              whileHover={canGenerate ? { scale: 1.02 } : {}}
              whileTap={canGenerate ? { scale: 0.98 } : {}}
              onClick={handleGenerate}
              disabled={!canGenerate}
              className={`
                px-12 py-5 rounded-2xl font-semibold text-lg
                transition-all duration-300 shadow-lg
                ${canGenerate
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-primary-500/30'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }
              `}
            >
              {isLoading ? (
                <div className="flex items-center gap-3">
                  <svg className="animate-spin h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Generating...</span>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Generate Cover Letter & Score</span>
                </div>
              )}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {results && (
            <div id="results" className="pt-12 border-t-2 border-gray-200">
              <Results
                coverLetter={results.coverLetter}
                compatibilityScore={results.compatibilityScore}
                companyValues={results.companyValues}
                company={results.company}
                onCoverLetterChange={(newLetter) => {
                  setResults({ ...results, coverLetter: newLetter });
                }}
              />
            </div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-gray-200 bg-white mt-24">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-gray-600">
          <p className="text-sm">
            Powered by OpenAI GPT-4 • Built with Next.js, TypeScript & Firebase
          </p>
        </div>
      </footer>
    </div>
  );
}
