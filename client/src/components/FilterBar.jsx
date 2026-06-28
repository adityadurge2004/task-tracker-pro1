import React from 'react';

const statusFilters = ['All', 'Pending', 'In Progress', 'Completed'];
const sortOptions = ['Newest', 'Oldest', 'Priority', 'Due Date'];

export default function FilterBar({ filterStatus, setFilterStatus, sortBy, setSortBy }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex gap-2 flex-wrap">
        {statusFilters.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
              filterStatus === status
                ? 'bg-primary text-white shadow-soft'
                : 'bg-slate-100 dark:bg-slate-700 text-secondary dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="input-field w-auto ml-auto"
      >
        {sortOptions.map((option) => (
          <option key={option} value={option}>
            Sort: {option}
          </option>
        ))}
      </select>
    </div>
  );
}
