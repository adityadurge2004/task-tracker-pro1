import React from 'react';
import { FiInbox, FiPlus } from 'react-icons/fi';

export default function EmptyState({ onCreateClick }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-20 h-20 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mb-5">
        <FiInbox size={32} className="text-primary" />
      </div>
      <h3 className="text-lg font-semibold">No tasks available</h3>
      <p className="text-sm text-slate-400 mt-1.5 max-w-xs">
        You don't have any tasks yet. Create your first task to get started.
      </p>
      <button onClick={onCreateClick} className="btn-primary mt-6">
        <FiPlus size={16} /> Create Task
      </button>
    </div>
  );
}
