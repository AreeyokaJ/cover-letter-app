'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
}

export default function JobDescriptionInput({ value, onChange, isLoading }: JobDescriptionInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="w-full"
    >
      <div className="bg-white rounded-2xl card-shadow p-8">
        <label className="block mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <span className="text-xl font-display font-semibold text-gray-900">
              Job Description
            </span>
          </div>
        </label>

        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={isLoading}
          placeholder="Paste the full job description here...

Include:
• Job title and company name
• Requirements and qualifications
• Responsibilities
• Company information (if available)"
          className={`
            w-full min-h-[300px] p-6 
            border-2 border-gray-200 rounded-xl
            focus:border-primary-500 focus:ring-4 focus:ring-primary-100
            transition-all duration-200
            resize-vertical
            font-body text-gray-700
            placeholder:text-gray-400
            ${isLoading ? 'opacity-50 cursor-not-allowed bg-gray-50' : 'bg-white'}
          `}
        />

        {value && (
          <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>{value.split(/\s+/).length} words</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
