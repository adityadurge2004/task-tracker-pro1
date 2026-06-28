import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';

export default function DeleteModal({ isOpen, task, onCancel, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50">
      <div className="card w-full max-w-sm p-6 text-center">
        <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4">
          <FiAlertTriangle size={24} className="text-danger" />
        </div>
        <h3 className="font-semibold text-base">Delete this task?</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          Are you sure you want to delete "{task?.title}"? This action cannot be undone.
        </p>
        <div className="flex gap-3 mt-6">
          <button onClick={onCancel} className="btn-secondary flex-1">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn-danger flex-1">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
