import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, CheckCircle2, Circle, Trash2, Calendar, Target, Clock, Flame, X, Edit2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LanguageContext';

const API = 'http://localhost:5000/api';
const getToken = () => localStorage.getItem('token');

const categoryColors = {
  ASSIGNMENT: { bg: 'rgba(99,102,241,0.15)', text: '#818cf8', border: 'rgba(99,102,241,0.3)', key: 'assignment' },
  EXAM:       { bg: 'rgba(239,68,68,0.1)',   text: '#fca5a5', border: 'rgba(239,68,68,0.25)', key: 'exam' },
  PROJECT:    { bg: 'rgba(245,158,11,0.1)',  text: '#fcd34d', border: 'rgba(245,158,11,0.25)', key: 'project' },
  READING:    { bg: 'rgba(16,185,129,0.1)',  text: '#6ee7b7', border: 'rgba(16,185,129,0.25)', key: 'reading' },
};

export default function Dashboard() {
  const { isDark } = useTheme();
  const { t } = useLang();

  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [formData, setFormData] = useState({ title: '', description: '', due_date: '', category: 'ASSIGNMENT' });
  const [editTaskId, setEditTaskId] = useState(null);

  const fullName = localStorage.getItem('fullName') || localStorage.getItem('username') || 'Student';

  const bg      = isDark ? '#0f0f1a' : '#f8f9fc';
  const cardBg  = isDark ? '#1a1a2e' : '#ffffff';
  const textMain = isDark ? '#ffffff' : '#1a1a2e';
  const textMuted= isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)';
  const border  = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
  const inputBg  = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
  const inputBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.12)';

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API}/tasks`, { headers: { Authorization: `Bearer ${getToken()}` } });
      setTasks(res.data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear(); window.location.href = '/login';
      }
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      if (editTaskId) {
        await axios.put(`${API}/tasks/${editTaskId}`, formData, { headers: { Authorization: `Bearer ${getToken()}` } });
      } else {
        await axios.post(`${API}/tasks`, formData, { headers: { Authorization: `Bearer ${getToken()}` } });
      }
      setFormData({ title: '', description: '', due_date: '', category: 'ASSIGNMENT' });
      setEditTaskId(null);
      setShowForm(false);
      fetchTasks();
    } catch {}
  };

  const handleEditClick = (task) => {
    setEditTaskId(task.id);
    setFormData({ 
      title: task.title, 
      description: task.description || '', 
      due_date: task.due_date || '', 
      category: task.category,
      status: task.status
    });
    setShowForm(true);
  };

  const handleCloseModal = () => {
    setShowForm(false);
    setEditTaskId(null);
    setFormData({ title: '', description: '', due_date: '', category: 'ASSIGNMENT' });
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
    try {
      await axios.put(`${API}/tasks/${task.id}`, { status: newStatus }, { headers: { Authorization: `Bearer ${getToken()}` } });
      fetchTasks();
    } catch {}
  };

  const deleteTask = async (id) => {
    if (!window.confirm(t('deleteTask'))) return;
    try {
      await axios.delete(`${API}/tasks/${id}`, { headers: { Authorization: `Bearer ${getToken()}` } });
      fetchTasks();
    } catch {}
  };

  const completedCount = tasks.filter(t => t.status === 'COMPLETED').length;
  const pendingCount   = tasks.filter(t => t.status !== 'COMPLETED').length;
  const completionRate = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const filteredTasks = filter === 'ALL' ? tasks
    : filter === 'PENDING'    ? tasks.filter(t => t.status !== 'COMPLETED')
    : tasks.filter(t => t.status === 'COMPLETED');

  const today = new Date();
  const isOverdue = (d) => d && new Date(d) < today;
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : null;
  const hour = today.getHours();
  const greeting = hour < 12 ? t('goodMorning') : t('goodAfternoon');

  const statCards = [
    { label: t('totalTasks'),   value: tasks.length,     icon: Target,       color: '#6366f1', glow: 'rgba(99,102,241,0.18)' },
    { label: t('completed'),    value: completedCount,   icon: CheckCircle2, color: '#22c55e', glow: 'rgba(34,197,94,0.12)'  },
    { label: t('pending'),      value: pendingCount,     icon: Clock,        color: '#f59e0b', glow: 'rgba(245,158,11,0.12)' },
    { label: t('completionRate'), value: `${completionRate}%`, icon: Flame,  color: '#8b5cf6', glow: 'rgba(139,92,246,0.15)' },
  ];

  return (
    <div className="flex min-h-screen" style={{ background: bg }}>
      <Sidebar />
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Header */}
        <header className="px-8 py-6 flex items-center justify-between flex-shrink-0"
          style={{ borderBottom: `1px solid ${border}` }}>
          <div>
            <h1 className="text-2xl font-black" style={{ color: textMain }}>
              {greeting}, {fullName.split(' ')[0]}
            </h1>
            <p className="text-sm mt-0.5" style={{ color: textMuted }}>
              {today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <button onClick={() => { setEditTaskId(null); setFormData({ title: '', description: '', due_date: '', category: 'ASSIGNMENT' }); setShowForm(true); }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 20px rgba(99,102,241,0.35)' }}>
            <Plus size={18} /> {t('addTask')}
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {statCards.map(({ label, value, icon: Icon, color, glow }) => (
              <div key={label} className="p-5 rounded-2xl relative overflow-hidden"
                style={{ background: cardBg, border: `1px solid ${border}` }}>
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full -translate-y-1/2 translate-x-1/2"
                  style={{ background: `radial-gradient(circle, ${glow} 0%, transparent 70%)` }} />
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                  style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                  <Icon size={16} color={color} />
                </div>
                <div className="text-3xl font-black mb-1" style={{ color }}>{value}</div>
                <div className="text-xs" style={{ color: textMuted }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          {tasks.length > 0 && (
            <div className="mb-6 p-5 rounded-2xl" style={{ background: cardBg, border: `1px solid ${border}` }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold" style={{ color: textMain }}>{t('overallProgress')}</span>
                <span className="text-sm font-bold" style={{ color: '#818cf8' }}>{completionRate}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${completionRate}%`, background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
              </div>
            </div>
          )}

          {/* Filter tabs */}
          <div className="flex items-center gap-2 mb-6">
            {[['ALL', t('allTasks')], ['PENDING', t('pending')], ['COMPLETED', t('completed')]].map(([key, label]) => (
              <button key={key} onClick={() => setFilter(key)}
                className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-all"
                style={{
                  background: filter === key ? 'rgba(99,102,241,0.15)' : 'transparent',
                  color: filter === key ? '#818cf8' : textMuted,
                  border: filter === key ? '1px solid rgba(99,102,241,0.3)' : `1px solid ${border}`,
                }}>
                {label}
                <span className="ml-2 text-xs opacity-70">
                  {key === 'ALL' ? tasks.length : key === 'PENDING' ? pendingCount : completedCount}
                </span>
              </button>
            ))}
          </div>

          {/* Task list */}
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)' }}>
                <CheckCircle2 size={36} color="#6366f1" />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: textMain }}>{t('allCaughtUp')}</h3>
              <p className="text-sm" style={{ color: textMuted }}>{t('clickAddTask')}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTasks.map(task => {
                const cat = categoryColors[task.category] || categoryColors.ASSIGNMENT;
                const overdue = task.status !== 'COMPLETED' && isOverdue(task.due_date);
                return (
                  <div key={task.id}
                    className="p-5 rounded-2xl flex items-start gap-4 group transition-all duration-200"
                    style={{
                      background: task.status === 'COMPLETED' ? (isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)') : cardBg,
                      border: `1px solid ${border}`,
                      opacity: task.status === 'COMPLETED' ? 0.6 : 1,
                    }}>
                    <button onClick={() => toggleStatus(task)} className="mt-0.5 flex-shrink-0 transition-transform hover:scale-110">
                      {task.status === 'COMPLETED'
                        ? <CheckCircle2 size={22} color="#22c55e" />
                        : <Circle size={22} color={textMuted} />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap mb-1">
                        <h3 className="text-base font-semibold"
                          style={{ textDecoration: task.status === 'COMPLETED' ? 'line-through' : 'none', color: task.status === 'COMPLETED' ? textMuted : textMain }}>
                          {task.title}
                        </h3>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                          style={{ background: cat.bg, color: cat.text, border: `1px solid ${cat.border}` }}>
                          {t(cat.key)}
                        </span>
                        {overdue && (
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                            style={{ background: 'rgba(239,68,68,0.12)', color: '#fca5a5', border: '1px solid rgba(239,68,68,0.2)' }}>
                            {t('overdue')}
                          </span>
                        )}
                      </div>
                      {task.description && (
                        <p className="text-sm mb-2 line-clamp-1" style={{ color: textMuted }}>{task.description}</p>
                      )}
                      {task.due_date && (
                        <div className="flex items-center gap-1.5 text-xs" style={{ color: overdue ? '#fca5a5' : textMuted }}>
                          <Calendar size={12} />
                          {t('due')} {formatDate(task.due_date)}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                      <button onClick={() => handleEditClick(task)}
                        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: 'rgba(99,102,241,0.1)', color: '#818cf8' }}>
                        <Edit2 size={15} />
                      </button>
                      <button onClick={() => deleteTask(task.id)}
                        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: 'rgba(239,68,68,0.1)', color: '#fca5a5' }}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}>
          <div className="w-full max-w-md rounded-2xl p-8"
            style={{ background: cardBg, border: `1px solid ${border}` }}>
            <div className="flex items-center justify-between mb-7">
              <h2 className="text-xl font-bold" style={{ color: textMain }}>{editTaskId ? (t('editTask') || 'Edit Task') : t('addTask')}</h2>
              <button onClick={handleCloseModal}
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: inputBg, color: textMuted }}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('taskTitle')} *</label>
                <input type="text" required
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                  style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain }}
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder={t('taskTitlePlaceholder')} />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('category')}</label>
                <select className="w-full px-4 py-3 rounded-xl outline-none transition-all appearance-none"
                  style={{ background: isDark ? '#1e1e35' : '#ffffff', border: `1px solid ${inputBorder}`, color: isDark ? '#e2e8f0' : '#1a1a2e', colorScheme: isDark ? 'dark' : 'light' }}
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}>
                  <option value="ASSIGNMENT" style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{t('assignment')}</option>
                  <option value="EXAM"       style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{t('exam')}</option>
                  <option value="PROJECT"    style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{t('project')}</option>
                  <option value="READING"    style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{t('reading')}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('description')}</label>
                <textarea rows={3} className="w-full px-4 py-3 rounded-xl outline-none resize-none transition-all"
                  style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain }}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder={t('optionalNotes')} />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('dueDate')}</label>
                <input type="date" className="w-full px-4 py-3 rounded-xl outline-none transition-all"
                  style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain, colorScheme: isDark ? 'dark' : 'light' }}
                  value={formData.due_date}
                  onChange={e => setFormData({ ...formData, due_date: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={handleCloseModal}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold"
                  style={{ background: inputBg, color: textMuted }}>
                  {t('cancel')}
                </button>
                <button type="submit" className="flex-1 py-3 rounded-xl text-sm font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                  {editTaskId ? (t('saveChanges') || 'Save') : t('addTaskBtn')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
