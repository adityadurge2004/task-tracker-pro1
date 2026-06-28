import { useState, useEffect, useCallback, useMemo } from 'react';
import { toast } from 'react-toastify';
import * as api from '../services/api';

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getTasks();
      setTasks(res.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (taskData) => {
    try {
      const res = await api.createTask(taskData);
      setTasks((prev) => [res.data.data, ...prev]);
      toast.success('Task created successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create task');
      return false;
    }
  };

  const editTask = async (id, taskData) => {
    try {
      const res = await api.updateTask(id, taskData);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data.data : t)));
      toast.success('Task updated successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
      return false;
    }
  };

  const removeTask = async (id) => {
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success('Task deleted successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
      return false;
    }
  };

  const priorityWeight = { High: 3, Medium: 2, Low: 1 };

  const visibleTasks = useMemo(() => {
    let result = [...tasks];

    if (searchTerm.trim()) {
      result = result.filter((t) =>
        t.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'All') {
      result = result.filter((t) => t.status === filterStatus);
    }

    switch (sortBy) {
      case 'Oldest':
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'Priority':
        result.sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);
        break;
      case 'Due Date':
        result.sort((a, b) => {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        });
        break;
      case 'Newest':
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    return result;
  }, [tasks, searchTerm, filterStatus, sortBy]);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      completed: tasks.filter((t) => t.status === 'Completed').length,
      pending: tasks.filter((t) => t.status === 'Pending').length,
      highPriority: tasks.filter((t) => t.priority === 'High').length,
    }),
    [tasks]
  );

  return {
    tasks: visibleTasks,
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
    refetch: fetchTasks,
  };
}
