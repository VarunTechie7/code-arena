'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Timer from '../components/Timer';

export default function ContestPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const timeRef = useRef(0);
  const [sessionData, setSessionData] = useState(null);

  useEffect(() => {
    const teamName = sessionStorage.getItem('teamName');
    const memberName = sessionStorage.getItem('memberName');
    const member2Name = sessionStorage.getItem('member2Name');
    const language = sessionStorage.getItem('language');

    if (!teamName || !language) {
      router.push('/');
      return;
    }

    setSessionData({ teamName, memberName, member2Name, language });

    const fetchQuestions = async () => {
      try {
        const res = await fetch(`/api/getQuestions?language=${language}`);
        const data = await res.json();
        if (data.success) {
          setQuestions(data.questions);
        }
      } catch (error) {
        console.error('Error fetching questions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [router]);

  const handleAnswerChange = useCallback((questionNo, value) => {
    setAnswers(prev => ({ ...prev, [questionNo]: value }));
  }, []);

  const handleTimeUpdate = useCallback((seconds) => {
    timeRef.current = seconds;
  }, []);

  const handleSubmit = async () => {
    if (!confirm('Are you sure you want to submit your contest answers?')) return;
    
    setSubmitting(true);
    
    const formattedTime = (() => {
      const m = Math.floor(timeRef.current / 60).toString().padStart(2, '0');
      const s = (timeRef.current % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
    })();

    const submissionData = {
      teamName: sessionData.teamName,
      memberName: sessionData.memberName,
      member2Name: sessionData.member2Name,
      language: sessionData.language,
      answers,
      timestamp: formattedTime
    };

    try {
      const res = await fetch('/api/submitAnswers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });
      
      const data = await res.json();
      if (data.success) {
        router.push('/success');
      } else if (data.error === 'EXCEL_LOCKED') {
        alert('⚠️ Cannot save submission. The Answers.csv file is currently open on the server. Please close Microsoft Excel and try submitting again (your answers will not be lost).');
        setSubmitting(false);
      } else {
        alert('Submission failed. Please try again.');
        setSubmitting(false);
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('An error occurred. Please check your connection and try again.');
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col animate-in fade-in duration-500">
      {/* Sticky Header with Timer */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-surface-900/80 backdrop-blur-lg border-b border-surface-200 dark:border-surface-800 shadow-sm -mx-4 sm:-mx-6 px-4 sm:px-6">
        <div className="max-w-md mx-auto flex justify-between items-center py-4">
          <div className="text-sm font-semibold text-surface-500 dark:text-surface-400">
            {sessionData?.language}
          </div>
          <div className="bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 px-4 py-1 rounded-full border border-brand-200 dark:border-brand-700 shadow-inner">
            <Timer onTimeUpdate={handleTimeUpdate} />
          </div>
        </div>
      </div>

      <div className="space-y-8 mb-12 mt-8">
        {questions.length === 0 ? (
          <div className="p-8 text-center text-surface-500 glass-card">
            No questions available for {sessionData?.language}.
          </div>
        ) : (
          questions.map((q, idx) => (
            <div key={q['Question No']} className="glass-card overflow-hidden">
              <div className="bg-surface-100 dark:bg-surface-800/80 px-5 py-3 border-b border-surface-200 dark:border-surface-700 flex justify-between items-center">
                <span className="font-bold text-surface-900 dark:text-white">Question {q['Question No']}</span>
                <span className="text-xs text-brand-600 dark:text-brand-400 font-medium bg-brand-50 dark:bg-brand-900/40 px-2 pl-1 py-1 flex items-center gap-1 rounded justify-center">
                    <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    Buggy Code
                </span>
              </div>
              
              <div className="p-0">
                <pre className="bg-[#1e1e1e] text-[#d4d4d4] p-5 overflow-x-auto text-sm font-mono leading-relaxed border-b border-surface-200 dark:border-surface-700">
                  <code>{q['Question']}</code>
                </pre>
              </div>

              <div className="p-4 bg-white dark:bg-surface-900/50 mt-1">
                <label className="block text-xs font-bold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-2">
                  Your Solution
                </label>
                <textarea
                  className="w-full p-4 bg-surface-50 dark:bg-surface-800 border-2 border-surface-200 dark:border-surface-700 rounded-xl focus:ring-0 focus:border-brand-500 outline-none transition-all resize-y min-h-[150px] font-mono text-sm text-surface-900 dark:text-surface-100"
                  placeholder="Type your corrected code here..."
                  spellCheck="false"
                  value={answers[q['Question No']] || ''}
                  onChange={(e) => handleAnswerChange(q['Question No'], e.target.value)}
                />
              </div>
            </div>
          ))
        )}
      </div>

      <div className="pb-8">
        <button 
          onClick={handleSubmit} 
          disabled={submitting || questions.length === 0}
          className={`btn-primary bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/30 ${
            (submitting || questions.length === 0) ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {submitting ? (
             <div className="flex items-center">
                 <div className="animate-spin mr-2 h-5 w-5 border-b-2 border-white rounded-full"></div>
                 Submitting...
             </div>
          ) : (
            'Submit Contest'
          )}
        </button>
      </div>
    </div>
  );
}
