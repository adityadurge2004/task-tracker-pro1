import React from 'react';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="w-10 h-10 border-4 border-slate-200 border-t-primary rounded-full animate-spin" />
      <p className="text-sm text-slate-400 mt-4">Loading tasks...</p>
    </div>
  );
}
