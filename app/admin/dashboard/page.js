'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (localStorage.getItem('adminAuth') !== 'true') {
      router.push('/admin');
      return;
    }

    fetchSubmissions();
  }, [router]);

  const fetchSubmissions = async () => {
    try {
      const res = await fetch('/api/admin/submissions');
      const data = await res.json();
      if (data.success) {
        setSubmissions(data.submissions);
      }
    } catch (error) {
      console.error('Error fetching submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    if (submissions.length === 0) return;

    // Get all unique answer keys across all submissions
    const answerKeys = new Set();
    submissions.forEach(s => {
      Object.keys(s.answers || {}).forEach(k => answerKeys.add(k));
    });
    const sortedAnswerKeys = Array.from(answerKeys).sort((a, b) => parseInt(a) - parseInt(b));

    const headers = ['Team Name', 'Member 1', 'Member 2', 'Language', 'Time Taken', 'Submitted At', ...sortedAnswerKeys.map(k => `Answer ${k}`)];
    
    const rows = submissions.map(s => {
      const base = [
        s.team_name,
        s.member1_name,
        s.member2_name,
        s.language,
        s.submission_time,
        new Date(s.created_at).toLocaleString()
      ];
      const answers = sortedAnswerKeys.map(k => s.answers[k] || '');
      return [...base, ...answers].map(val => `"${String(val).replace(/"/g, '""')}"`).join(',');
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `submissions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="flex-1 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col pt-8 animate-in fade-in duration-500 max-w-4xl mx-auto w-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-surface-900 dark:text-white">Admin Dashboard</h1>
          <p className="text-surface-500 dark:text-surface-400">Total Submissions: {submissions.length}</p>
        </div>
        <button 
          onClick={downloadCSV}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download CSV
        </button>
      </div>

      <div className="glass-card overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-100 dark:bg-surface-800 border-b border-surface-200 dark:border-surface-700">
              <th className="px-6 py-4 text-sm font-bold text-surface-700 dark:text-surface-300">Team Name</th>
              <th className="px-6 py-4 text-sm font-bold text-surface-700 dark:text-surface-300">Language</th>
              <th className="px-6 py-4 text-sm font-bold text-surface-700 dark:text-surface-300">Time</th>
              <th className="px-6 py-4 text-sm font-bold text-surface-700 dark:text-surface-300">Submitted At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-200 dark:divide-surface-800">
            {submissions.map((s, idx) => (
              <tr key={s.id} className="hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-surface-900 dark:text-white">{s.team_name}</div>
                  <div className="text-xs text-surface-500">{s.member1_name} & {s.member2_name}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 rounded-md text-xs font-bold uppercase tracking-wider">
                    {s.language}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-mono">{s.submission_time}</td>
                <td className="px-6 py-4 text-sm text-surface-600 dark:text-surface-400">
                  {new Date(s.created_at).toLocaleTimeString()}
                </td>
              </tr>
            ))}
            {submissions.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-12 text-center text-surface-500">No submissions yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
