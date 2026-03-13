'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LanguagePage() {
  const router = useRouter();
  const [selectedLang, setSelectedLang] = useState(null);

  useEffect(() => {
    // Basic guard
    if (!sessionStorage.getItem('teamName')) {
      router.push('/team');
    }
  }, [router]);

  const languages = [
    { id: 'Python', icon: '🐍' },
    { id: 'Java', icon: '☕' },
    { id: 'C', icon: '⚡' },
  ];

  const handleConfirm = () => {
    if (selectedLang) {
      sessionStorage.setItem('language', selectedLang);
      router.push('/instructions');
    }
  };

  return (
    <div className="flex-1 flex flex-col pt-12 animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2 text-surface-900 dark:text-white">Choose Language</h1>
        <p className="text-surface-500 dark:text-surface-400">Select your weapon for the arena.</p>
      </div>

      <div className="space-y-4 mb-8">
        {languages.map((lang) => (
          <button
            key={lang.id}
            onClick={() => setSelectedLang(lang.id)}
            className={`w-full p-5 rounded-2xl flex items-center justify-between transition-all duration-200 border-2 ${
              selectedLang === lang.id
                ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 shadow-md transform scale-[1.02]'
                : 'border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 hover:border-brand-300'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-3xl">{lang.icon}</span>
              <span className="text-xl font-semibold">{lang.id}</span>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              selectedLang === lang.id ? 'border-brand-500 bg-brand-500' : 'border-gray-300 dark:border-gray-600'
            }`}>
              {selectedLang === lang.id && (
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 p-4 rounded-xl mb-8 flex items-start gap-3">
        <svg className="w-6 h-6 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p className="text-sm font-medium leading-relaxed">
          <span className="font-bold">Warning:</span> Once you select a language and proceed, it cannot be changed later. Choose carefully!
        </p>
      </div>

      <div className="mt-auto">
        <button 
          onClick={handleConfirm} 
          disabled={!selectedLang}
          className={`btn-primary ${!selectedLang ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Confirm Language
        </button>
      </div>
    </div>
  );
}
