import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import Loader from '../components/Loader';
import { getTasks, createTask, updateTask, deleteTask } from '../services/taskService';

const Dashboard = () => {
  const [tasks,     setTasks]     = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [error,     setError]     = useState('');
  const [filters,   setFilters]   = useState({
    status: '', priority: '', search: '',
  });

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.status)   params.status   = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search)   params.search   = filters.search;
      const { data } = await getTasks(params);
      setTasks(data);
    } catch {
      setError('Failed to load tasks. Please refresh.');
    } finally {
      setLoading(false);
    }
  }, [filters.status, filters.priority, filters.search]);

  // Debounce search, instant for dropdowns
  useEffect(() => {
    const delay = filters.search ? 350 : 0;
    const t = setTimeout(fetchTasks, delay);
    return () => clearTimeout(t);
  }, [fetchTasks, filters.search]);

  const handleCreate = async (formData) => {
    const { data } = await createTask(formData);
    setTasks((prev) => [data, ...prev]);
  };

  const handleUpdate = async (id, updates) => {
    const { data } = await updateTask(id, updates);
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const setFilter = (key, val) =>
    setFilters((prev) => ({ ...prev, [key]: val }));

  const total     = tasks.length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  const pending   = total - completed;
  const hasFilter = filters.status || filters.priority || filters.search;

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main">
        {/* Header */}
        <div className="page-header">
          <div>
            <h2 className="page-title">My Tasks</h2>
            <p className="page-sub">Stay on top of what matters</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            + New Task
          </button>
        </div>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-box">
            <span className="stat-num">{total}</span>
            <span className="stat-lbl">Total</span>
          </div>
          <div className="stat-box stat-box--green">
            <span className="stat-num">{completed}</span>
            <span className="stat-lbl">Completed</span>
          </div>
          <div className="stat-box stat-box--amber">
            <span className="stat-num">{pending}</span>
            <span className="stat-lbl">Pending</span>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          <div className="search-wrap">
            <svg
              className="search-icon"
              viewBox="0 0 20 20"
              fill="currentColor"
              width="16"
              height="16"
            >
              <path
                fillRule="evenodd"
                d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                clipRule="evenodd"
              />
            </svg>
            <input
              className="search-input"
              placeholder="Search tasks…"
              value={filters.search}
              onChange={(e) => setFilter('search', e.target.value)}
            />
          </div>

          <select
            className="filter-select"
            value={filters.status}
            onChange={(e) => setFilter('status', e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            className="filter-select"
            value={filters.priority}
            onChange={(e) => setFilter('priority', e.target.value)}
          >
            <option value="">All Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          {hasFilter && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => setFilters({ status: '', priority: '', search: '' })}
            >
              Clear filters
            </button>
          )}
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Task List */}
        {loading ? (
          <Loader />
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No tasks here</h3>
            <p>
              {hasFilter
                ? 'Try adjusting your filters'
                : 'Create your first task to get started'}
            </p>
            {!hasFilter && (
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                Create Task
              </button>
            )}
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <TaskModal onClose={() => setShowModal(false)} onSubmit={handleCreate} />
      )}
    </div>
  );
};

export default Dashboard;
