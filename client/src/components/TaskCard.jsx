import React from 'react';
import { FiEdit2, FiTrash2, FiCalendar, FiClock } from 'react-icons/fi';

const priorityStyles = {
  Low: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300',
  Medium: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300',
  High: 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300',
};

const statusStyles = {
  Pending: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  'In Progress': 'bg-blue-50 text-primary dark:bg-blue-900/30 dark:text-blue-300',
  Completed: 'bg-green-50 text-success dark:bg-green-900/30 dark:text-green-300',
};

export default function TaskCard({ task, onEdit, onDelete }) {
  const formatDate = (date) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="card p-5 flex flex-col gap-3 animate-fadeIn">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-base leading-snug break-words">{task.title}</h3>
        <span className={`badge ${priorityStyles[task.priority]} shrink-0`}>{task.priority}</span>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3">{task.description}</p>

      <div className="flex items-center justify-between">
        <span className={`badge ${statusStyles[task.status]}`}>{task.status}</span>
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <FiCalendar size={13} />
          <span>{formatDate(task.dueDate)}</span>
        </div>
      </div>

      <div className="flex items-center gap-1 text-xs text-slate-400">
        <FiClock size={13} />
        <span>Created {formatDate(task.createdAt)}</span>
      </div>

      <div className="flex items-center gap-2 mt-1 pt-3 border-t border-slate-100 dark:border-slate-700">
        <button
          onClick={() => onEdit(task)}
          className="btn-secondary flex-1 !py-2 text-sm"
        >
          <FiEdit2 size={14} /> Edit
        </button>
        <button
          onClick={() => onDelete(task)}
          className="btn-danger flex-1 !py-2 text-sm"
        >
          <FiTrash2 size={14} /> Delete
        </button>
      </div>
    </div>
  );
}
