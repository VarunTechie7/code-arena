'use client';

import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div className="flex-1 flex flex-col justify-center items-center text-center space-y-8 animate-in zoom-in-95 duration-500">
      
      <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center animate-bounce shadow-lg shadow-emerald-500/20 mb-4">
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-surface-900 dark:text-white">
          Submission Successful
        </h1>
        <p className="text-surface-600 dark:text-surface-400 max-w-sm mx-auto text-lg pt-2 leading-relaxed">
          Thank you for participating in Code Arena. Your answers have been recorded successfully.
        </p>
      </div>

      <div className="glass-card p-6 mt-6 max-w-sm w-full bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800">
         <p className="text-sm text-emerald-800 dark:text-emerald-300 font-medium">
             Judges will evaluate your answers shortly. You may now close this window.
         </p>
      </div>

    </div>
  );
}
