'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  isLoading?: boolean;
}

export default function FileUpload({ onFileSelect, selectedFile, isLoading }: FileUploadProps) {
  const [isDragActive, setIsDragActive] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
    setIsDragActive(false);
  }, [onFileSelect]);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
    },
    maxFiles: 1,
    disabled: isLoading,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <div
        {...getRootProps()}
        className={`
          relative overflow-hidden
          border-2 border-dashed rounded-2xl p-12
          transition-all duration-300 cursor-pointer
          ${isDragActive 
            ? 'border-primary-500 bg-primary-50' 
            : 'border-gray-300 bg-white hover:border-primary-400 hover:bg-orange-50/30'
          }
          ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          {/* Upload Icon */}
          <div className={`
            w-20 h-20 rounded-full flex items-center justify-center
            transition-all duration-300
            ${isDragActive ? 'bg-primary-500 scale-110' : 'bg-primary-100'}
          `}>
            <svg
              className={`w-10 h-10 ${isDragActive ? 'text-white' : 'text-primary-600'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </div>

          {/* Upload Text */}
          <div>
            {selectedFile ? (
              <div className="space-y-2">
                <p className="text-lg font-semibold text-gray-900">
                  {selectedFile.name}
                </p>
                <p className="text-sm text-gray-500">
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
                <p className="text-sm text-primary-600 font-medium">
                  Click or drag to replace
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-lg font-semibold text-gray-900">
                  Drop your resume here
                </p>
                <p className="text-sm text-gray-500">
                  or click to browse files
                </p>
                <p className="text-xs text-gray-400">
                  Supports PDF, DOCX, TXT (max 10MB)
                </p>
              </div>
            )}
          </div>

          {/* File Type Icons */}
          {!selectedFile && (
            <div className="flex items-center gap-3 pt-2">
              {[
                { label: 'PDF', color: 'text-red-600' },
                { label: 'DOCX', color: 'text-blue-600' },
                { label: 'TXT', color: 'text-gray-600' },
              ].map((type) => (
                <span
                  key={type.label}
                  className={`text-xs font-medium ${type.color} bg-white px-3 py-1 rounded-full border border-gray-200`}
                >
                  {type.label}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary-200 rounded-tl-2xl opacity-50" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary-200 rounded-br-2xl opacity-50" />
      </div>
    </motion.div>
  );
}
