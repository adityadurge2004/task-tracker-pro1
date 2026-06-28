import React from 'react';
import { FiGrid, FiCheckCircle, FiClock, FiAlertTriangle, FiX } from 'react-icons/fi';

export default function Sidebar({ stats, isOpen, onClose }) {
  const items = [
    { label: 'Total Tasks', value: stats.total, icon: FiGrid, color: 'text-primary bg-blue-50 dark:bg-blue-900/30' },
    { label: 'Completed', value: stats.completed, icon: FiCheckCircle, color: 'text-success bg-green-50 dark:bg-green-900/30' },
    { label: 'Pending', value: stats.pending, icon: FiClock, color: 'text-warning bg-amber-50 dark:bg-amber-900/30' },
    { label: 'High Priority', value: stats.highPriority, icon: FiAlertTriangle, color: 'text-danger bg-red-50 dark:bg-red-900/30' },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen lg:h-[calc(100vh)] w-72 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 p-5`}
      >
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <span className="font-bold text-lg">Dashboard</span>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100">
            <FiX size={18} />
          </button>
        </div>
        <h2 className="text-xs font-semibold uppercase text-slate-400 mb-4 tracking-wider hidden lg:block">
          Overview
        </h2>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.label} className="card p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                <item.icon size={18} />
              </div>
              <div>
                <p className="text-2xl font-bold leading-none">{item.value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 rounded-card bg-gradient-to-br from-primary to-blue-500 text-white">
          <p className="font-semibold text-sm">Stay productive 🚀</p>
          <p className="text-xs text-blue-100 mt-1">
            Organize your work and track progress in one clean dashboard.
          </p>
        </div>
      </aside>
    </>
  );
}
