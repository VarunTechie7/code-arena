import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col justify-center items-center text-center space-y-8 animate-in fade-in duration-500">
      <div className="space-y-4">
        <div className="inline-block p-3 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-500 rounded-2xl mb-2">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-surface-900 dark:text-white">
          Code Arena
        </h1>
        <h2 className="text-xl md:text-2xl font-medium text-surface-600 dark:text-surface-300">
          Debugging Challenge
        </h2>
      </div>

      <p className="text-surface-500 dark:text-surface-400 max-w-sm mx-auto text-lg leading-relaxed">
        Race against the clock. Find the bugs. Write the fixes. Compete for glory.
      </p>

      <div className="w-full max-w-sm pt-8 flex flex-col gap-4">
        <Link href="/team" className="btn-primary group">
          Enter Contest
          <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
        <Link href="/admin" className="text-surface-500 hover:text-brand-600 dark:text-surface-400 dark:hover:text-brand-500 text-sm font-semibold transition-colors flex items-center justify-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Host Login
        </Link>
      </div>
    </div>
  );
}
