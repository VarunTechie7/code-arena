'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function InstructionsPage() {
  const router = useRouter();

  useEffect(() => {
    // Basic guard
    if (!sessionStorage.getItem('language')) {
      router.push('/language');
    }
  }, [router]);

  return (
    <div className="flex-1 flex flex-col pt-8 sm:pt-12 animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2 text-surface-900 dark:text-white">Instructions</h1>
        <p className="text-surface-500 dark:text-surface-400">Read carefully before entering the arena.</p>
      </div>

      <div className="glass-card p-6 md:p-8 flex-1 flex flex-col mb-8">
        <ul className="space-y-5 text-surface-700 dark:text-surface-300">
          <li className="flex gap-4 items-start bg-slate-50 dark:bg-surface-800 p-4 rounded-xl border border-slate-100 dark:border-surface-700">
            <span className="text-brand-500 font-bold bg-brand-100 dark:bg-brand-900/30 w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
            <p className="leading-relaxed pt-1">Each team consists of two members.</p>
          </li>
          <li className="flex gap-4 items-start bg-slate-50 dark:bg-surface-800 p-4 rounded-xl border border-slate-100 dark:border-surface-700">
            <span className="text-brand-500 font-bold bg-brand-100 dark:bg-brand-900/30 w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
            <p className="leading-relaxed pt-1">Only one mobile device per team is allowed.</p>
          </li>
          <li className="flex gap-4 items-start bg-slate-50 dark:bg-surface-800 p-4 rounded-xl border border-slate-100 dark:border-surface-700">
            <span className="text-brand-500 font-bold bg-brand-100 dark:bg-brand-900/30 w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
            <p className="leading-relaxed pt-1">You must debug the given code snippets.</p>
          </li>
          <li className="flex gap-4 items-start bg-slate-50 dark:bg-surface-800 p-4 rounded-xl border border-slate-100 dark:border-surface-700">
            <span className="text-brand-500 font-bold bg-brand-100 dark:bg-brand-900/30 w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
            <p className="leading-relaxed pt-1">The timer starts once you click the START button.</p>
          </li>
          <li className="flex gap-4 items-start bg-slate-50 dark:bg-surface-800 p-4 rounded-xl border border-slate-100 dark:border-surface-700">
            <span className="text-brand-500 font-bold bg-brand-100 dark:bg-brand-900/30 w-8 h-8 rounded-full flex items-center justify-center shrink-0">5</span>
            <p className="leading-relaxed pt-1">Submit your answers as quickly as possible.</p>
          </li>
          <li className="flex gap-4 items-start bg-brand-50 dark:bg-brand-900/20 shadow-sm p-4 rounded-xl border border-brand-200 dark:border-brand-800">
            <span className="text-brand-600 dark:text-brand-400 font-bold bg-white dark:bg-brand-800 w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm">6</span>
            <p className="leading-relaxed pt-1 font-medium text-brand-900 dark:text-brand-100">
              The team with the most correct answers and the shortest completion time wins.
            </p>
          </li>
        </ul>
      </div>

      <div className="mt-auto">
        <Link href="/contest" className="btn-primary py-5 text-xl tracking-wide shadow-brand-500/30 group">
          <span className="group-hover:scale-105 transition-transform font-bold">START CONTEST</span>
        </Link>
      </div>
    </div>
  );
}
