import React from 'react';
import TaskCard from './TaskCard';
import Loader from './Loader';
import EmptyState from './EmptyState';

export default function TaskList({ tasks, loading, onEdit, onDelete, onCreateClick }) {
  if (loading) return <Loader />;

  if (!tasks.length) return <EmptyState onCreateClick={onCreateClick} />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
