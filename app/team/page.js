'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function TeamDetailsPage() {
  const router = useRouter();
  const [teamName, setTeamName] = useState('');
  const [memberName, setMemberName] = useState('');
  const [member2Name, setMember2Name] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (teamName && memberName && member2Name) {
      // Store temporarily in session storage
      sessionStorage.setItem('teamName', teamName);
      sessionStorage.setItem('memberName', memberName);
      sessionStorage.setItem('member2Name', member2Name);
      router.push('/language');
    }
  };

  return (
    <div className="flex-1 flex flex-col pt-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-surface-900 dark:text-white">Team Details</h1>
        <p className="text-surface-500 dark:text-surface-400">Let's get your team registered for the arena.</p>
      </div>

      <div className="glass-card p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 ml-1">
              Team Name
            </label>
            <input
              type="text"
              required
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="e.g. The Debuggers"
              className="input-field"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 ml-1">
              Member 1 Name
            </label>
            <input
              type="text"
              required
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              placeholder="First member's full name"
              className="input-field"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 ml-1">
              Member 2 Name
            </label>
            <input
              type="text"
              required
              value={member2Name}
              onChange={(e) => setMember2Name(e.target.value)}
              placeholder="Second member's full name"
              className="input-field"
            />
          </div>

          <div className="pt-4">
            <button type="submit" className="btn-primary">
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
