import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import DeleteModal from '../components/DeleteModal';
import useTasks from '../hooks/useTasks';

export default function Dashboard({ darkMode, onToggleDarkMode }) {
  const {
    tasks,
    loading,
    stats,
    searchTerm,
    setSearchTerm,
    filterStatus,
    setFilterStatus,
    sortBy,
    setSortBy,
    addTask,
    editTask,
    removeTask,
  } = useTasks();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openCreateForm = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleFormSubmit = (formData, id) => {
    if (id) return editTask(id, formData);
    return addTask(formData);
  };

  const confirmDelete = async () => {
    if (deleteTarget) {
      await removeTask(deleteTarget._id);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar stats={stats} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          onToggleSidebar={() => setSidebarOpen(true)}
          darkMode={darkMode}
          onToggleDarkMode={onToggleDarkMode}
        />

        <main className="flex-1 px-4 sm:px-6 py-6 max-w-7xl mx-auto w-full">
          <div className="bg-gradient-to-r from-primary to-blue-500 rounded-card p-6 sm:p-8 text-white mb-6 shadow-soft">
            <h1 className="text-2xl sm:text-3xl font-bold">Welcome back 👋</h1>
            <p className="text-blue-100 mt-1 text-sm sm:text-base">
              Here's what's happening with your tasks today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
            <button onClick={openCreateForm} className="btn-primary whitespace-nowrap">
              <FiPlus size={16} /> Create Task
            </button>
          </div>

          <div className="mb-6">
            <FilterBar
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </div>

          <TaskList
            tasks={tasks}
            loading={loading}
            onEdit={openEditForm}
            onDelete={setDeleteTarget}
            onCreateClick={openCreateForm}
          />
        </main>
      </div>

      <TaskForm
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        editingTask={editingTask}
      />

      <DeleteModal
        isOpen={!!deleteTarget}
        task={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
