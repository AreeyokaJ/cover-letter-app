'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CompatibilityScore, CompanyValues } from '@/types';

interface ResultsProps {
  coverLetter: string;
  compatibilityScore: CompatibilityScore;
  companyValues?: CompanyValues;
  company?: string;
  onCoverLetterChange?: (newLetter: string) => void;
}

export default function Results({ 
  coverLetter: initialCoverLetter, 
  compatibilityScore, 
  companyValues, 
  company,
  onCoverLetterChange 
}: ResultsProps) {
  const [coverLetter, setCoverLetter] = useState(initialCoverLetter);
  const [isEditing, setIsEditing] = useState(false);
  const [copiedCoverLetter, setCopiedCoverLetter] = useState(false);
  const [isExportingPDF, setIsExportingPDF] = useState(false);

  const handleCoverLetterChange = (newLetter: string) => {
    setCoverLetter(newLetter);
    onCoverLetterChange?.(newLetter);
  };

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedCoverLetter(true);
    setTimeout(() => setCopiedCoverLetter(false), 2000);
  };

  const exportToPDF = async () => {
    setIsExportingPDF(true);
    try {
      const response = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          coverLetter,
          company,
          compatibilityScore,
        }),
      });

      if (!response.ok) throw new Error('PDF export failed');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cover-letter-${company || 'application'}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('PDF export error:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExportingPDF(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-orange-100';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full space-y-8"
    >
      {/* Compatibility Score Card */}
      <div className="bg-white rounded-2xl card-shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-display font-bold text-gray-900">
            Interview Likelihood Score
          </h2>
          <div className={`
            ${getScoreBgColor(compatibilityScore.score)}
            ${getScoreColor(compatibilityScore.score)}
            px-6 py-3 rounded-full font-bold text-2xl
          `}>
            {compatibilityScore.score}%
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Skills Match', value: compatibilityScore.breakdown.skillsMatch },
            { label: 'Experience', value: compatibilityScore.breakdown.experienceMatch },
            { label: 'Cultural Fit', value: compatibilityScore.breakdown.culturalFit },
            { label: 'Overall Fit', value: compatibilityScore.breakdown.overallFit },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * idx }}
              className="bg-gray-50 rounded-xl p-4"
            >
              <p className="text-sm text-gray-600 mb-2">{item.label}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
                <span className="text-lg font-semibold text-gray-900">{item.value}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Strengths */}
        {compatibilityScore.strengths.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Key Strengths
            </h3>
            <ul className="space-y-2">
              {compatibilityScore.strengths.map((strength, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Gaps */}
        {compatibilityScore.gaps.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Areas to Address
            </h3>
            <ul className="space-y-2">
              {compatibilityScore.gaps.map((gap, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-700">
                  <span className="text-orange-500 mt-1">•</span>
                  <span>{gap}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Recommendation */}
        <div className="bg-primary-50 border-l-4 border-primary-500 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Recommendation</h3>
          <p className="text-gray-700 leading-relaxed">{compatibilityScore.recommendation}</p>
        </div>
      </div>

      {/* Company Values Card */}
      {companyValues && (
        <div className="bg-white rounded-2xl card-shadow p-8">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">
            {company ? `${company} - ` : ''}Company Values & Culture
          </h2>
          
          <div className="space-y-4">
            {companyValues.values.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Core Values</h3>
                <div className="flex flex-wrap gap-2">
                  {companyValues.values.map((value, idx) => (
                    <span
                      key={idx}
                      className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {companyValues.mission && (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Mission</h3>
                <p className="text-gray-700 leading-relaxed">{companyValues.mission}</p>
              </div>
            )}

            {companyValues.culture && (
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Culture</h3>
                <p className="text-gray-700 leading-relaxed">{companyValues.culture}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cover Letter Card with Edit & PDF Export */}
      <div className="bg-white rounded-2xl card-shadow-lg p-8">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <h2 className="text-3xl font-display font-bold text-gray-900">
            Your Cover Letter
          </h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-2 px-6 py-3 border-2 border-primary-500 text-primary-600 hover:bg-primary-50 rounded-xl transition-colors duration-200 font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              {isEditing ? 'Done Editing' : 'Edit'}
            </button>
            <button
              onClick={() => copyToClipboard(coverLetter)}
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors duration-200 font-medium"
            >
              {copiedCoverLetter ? (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </button>
            <button
              onClick={exportToPDF}
              disabled={isExportingPDF}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl transition-colors duration-200 font-medium disabled:opacity-50"
            >
              {isExportingPDF ? (
                <>
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Exporting...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export PDF
                </>
              )}
            </button>
          </div>
        </div>

        <div className="prose max-w-none">
          {isEditing ? (
            <textarea
              value={coverLetter}
              onChange={(e) => handleCoverLetterChange(e.target.value)}
              className="w-full min-h-[500px] p-6 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all resize-vertical font-body text-gray-700 text-lg leading-relaxed"
            />
          ) : (
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed text-lg">
              {coverLetter}
            </div>
          )}
        </div>

        {isEditing && (
          <div className="mt-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Tip:</strong> Edit your cover letter to personalize it further. Your changes will be included when you export to PDF.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
