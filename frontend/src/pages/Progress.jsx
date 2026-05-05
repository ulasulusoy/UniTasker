import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LanguageContext';
import { CheckCircle2, Clock, Flame, TrendingUp } from 'lucide-react';

const API = 'http://localhost:5000/api';
const getToken = () => localStorage.getItem('token');

const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

export default function Progress() {
  const { isDark } = useTheme();
  const { t } = useLang();
  const [tasks, setTasks] = useState([]);

  const bg       = isDark ? '#0f0f1a' : '#f8f9fc';
  const cardBg   = isDark ? '#1a1a2e' : '#ffffff';
  const textMain = isDark ? '#ffffff'  : '#1a1a2e';
  const textMuted= isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)';
  const border   = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';

  useEffect(() => {
    axios.get(`${API}/tasks`, { headers: { Authorization: `Bearer ${getToken()}` } })
      .then(r => setTasks(r.data))
      .catch(() => {});
  }, []);

  const completedTasks = tasks.filter(t => t.status === 'COMPLETED');
  const pendingTasks   = tasks.filter(t => t.status !== 'COMPLETED');
  const rate = tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  // Category breakdown
  const cats = ['ASSIGNMENT', 'EXAM', 'PROJECT', 'READING'];
  const catColors = { ASSIGNMENT: '#6366f1', EXAM: '#ef4444', PROJECT: '#f59e0b', READING: '#10b981' };
  const catLabels = { ASSIGNMENT: t('assignment'), EXAM: t('exam'), PROJECT: t('project'), READING: t('reading') };

  // Fake weekly activity (bars)
  const weekActivity = [3, 5, 2, 7, 4, 6, 1];
  const maxAct = Math.max(...weekActivity);

  return (
    <div className="flex min-h-screen" style={{ background: bg }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="px-8 py-6" style={{ borderBottom: `1px solid ${border}` }}>
          <h1 className="text-2xl font-black" style={{ color: textMain }}>{t('progressTitle')}</h1>
          <p className="text-sm mt-0.5" style={{ color: textMuted }}>{t('progressSubtitle')}</p>
        </div>

        <div className="p-8 space-y-6">
          {/* Top stats */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: t('tasksCompleted'), value: completedTasks.length, icon: CheckCircle2, color: '#22c55e' },
              { label: t('tasksPending'),   value: pendingTasks.length,   icon: Clock,        color: '#f59e0b' },
              { label: t('completionRate'), value: `${rate}%`,            icon: TrendingUp,   color: '#6366f1' },
              { label: t('studyStreak'),    value: `7 ${t('days')}`,      icon: Flame,        color: '#8b5cf6' },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="p-5 rounded-2xl relative overflow-hidden"
                style={{ background: cardBg, border: `1px solid ${border}` }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                  style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                  <Icon size={16} color={color} />
                </div>
                <div className="text-3xl font-black mb-1" style={{ color }}>{value}</div>
                <div className="text-xs" style={{ color: textMuted }}>{label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Weekly Activity chart */}
            <div className="p-6 rounded-2xl" style={{ background: cardBg, border: `1px solid ${border}` }}>
              <h3 className="text-base font-bold mb-6" style={{ color: textMain }}>{t('weeklyActivity')}</h3>
              <div className="flex items-end gap-3 h-36">
                {weekActivity.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full rounded-t-lg transition-all"
                      style={{
                        height: `${(val / maxAct) * 100}%`,
                        background: i === new Date().getDay()
                          ? 'linear-gradient(180deg, #6366f1, #8b5cf6)'
                          : isDark ? 'rgba(99,102,241,0.25)' : 'rgba(99,102,241,0.15)',
                        minHeight: '8px',
                      }} />
                    <span className="text-xs font-medium" style={{ color: textMuted }}>{DAYS[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Task breakdown */}
            <div className="p-6 rounded-2xl" style={{ background: cardBg, border: `1px solid ${border}` }}>
              <h3 className="text-base font-bold mb-6" style={{ color: textMain }}>{t('taskBreakdown')}</h3>
              <div className="space-y-4">
                {cats.map(cat => {
                  const count = tasks.filter(t => t.category === cat).length;
                  const pct = tasks.length > 0 ? Math.round((count / tasks.length) * 100) : 0;
                  return (
                    <div key={cat}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span style={{ color: textMain, fontWeight: 600 }}>{catLabels[cat]}</span>
                        <span style={{ color: catColors[cat], fontWeight: 700 }}>{count} tasks</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden" style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
                        <div className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${pct}%`, background: catColors[cat] }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recent activity */}
          <div className="p-6 rounded-2xl" style={{ background: cardBg, border: `1px solid ${border}` }}>
            <h3 className="text-base font-bold mb-5" style={{ color: textMain }}>{t('recentActivity')}</h3>
            {tasks.length === 0 ? (
              <p className="text-sm text-center py-8" style={{ color: textMuted }}>{t('noActivity')}</p>
            ) : (
              <div className="space-y-3">
                {tasks.slice(0, 5).map(task => (
                  <div key={task.id} className="flex items-center gap-4 py-3" style={{ borderBottom: `1px solid ${border}` }}>
                    <div className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: task.status === 'COMPLETED' ? '#22c55e' : '#f59e0b' }} />
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ color: textMain }}>{task.title}</p>
                      <p className="text-xs" style={{ color: textMuted }}>{task.category}</p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        background: task.status === 'COMPLETED' ? 'rgba(34,197,94,0.12)' : 'rgba(245,158,11,0.12)',
                        color: task.status === 'COMPLETED' ? '#22c55e' : '#f59e0b',
                      }}>
                      {task.status === 'COMPLETED' ? t('completed') : t('pending')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
