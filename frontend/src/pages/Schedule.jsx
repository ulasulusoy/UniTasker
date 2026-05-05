import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LanguageContext';
import { Plus, X, Clock, MapPin, Calendar } from 'lucide-react';

const DAY_KEYS = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
const EVENT_COLORS = {
  lecture:    { bg: 'rgba(99,102,241,0.15)',  text: '#818cf8',  border: 'rgba(99,102,241,0.3)' },
  labSession: { bg: 'rgba(245,158,11,0.12)',  text: '#fcd34d',  border: 'rgba(245,158,11,0.3)' },
  studyGroup: { bg: 'rgba(16,185,129,0.12)',  text: '#6ee7b7',  border: 'rgba(16,185,129,0.3)' },
  selfStudy:  { bg: 'rgba(139,92,246,0.12)',  text: '#c4b5fd',  border: 'rgba(139,92,246,0.3)' },
};

export default function Schedule() {
  const { isDark } = useTheme();
  const { t } = useLang();

  const bg       = isDark ? '#0f0f1a' : '#f8f9fc';
  const cardBg   = isDark ? '#1a1a2e' : '#ffffff';
  const textMain = isDark ? '#ffffff'  : '#1a1a2e';
  const textMuted= isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)';
  const border   = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
  const inputBg  = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
  const inputBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.12)';

  const [events, setEvents] = useState([
    { id: 1, day: 'monday',    title: 'Web Dev Lecture',      type: 'lecture',    start: '09:00', end: '11:00', location: 'Room A101' },
    { id: 2, day: 'tuesday',   title: 'CS Lab Session',       type: 'labSession', start: '13:00', end: '15:00', location: 'Lab B2' },
    { id: 3, day: 'wednesday', title: 'Project Study Group',  type: 'studyGroup', start: '16:00', end: '18:00', location: 'Library' },
    { id: 4, day: 'thursday',  title: 'Database Lecture',     type: 'lecture',    start: '10:00', end: '12:00', location: 'Room C205' },
    { id: 5, day: 'friday',    title: 'Self Study - Algorithms', type: 'selfStudy', start: '14:00', end: '16:00', location: 'Home' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ day: 'monday', title: '', type: 'lecture', start: '09:00', end: '10:00', location: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    setEvents([...events, { ...formData, id: Date.now() }]);
    setShowForm(false);
    setFormData({ day: 'monday', title: '', type: 'lecture', start: '09:00', end: '10:00', location: '' });
  };

  const handleDelete = (id) => setEvents(events.filter(e => e.id !== id));

  const todayIndex = new Date().getDay();
  const todayKey = DAY_KEYS[todayIndex === 0 ? 6 : todayIndex - 1];

  return (
    <div className="flex min-h-screen" style={{ background: bg }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="px-8 py-6 flex items-center justify-between" style={{ borderBottom: `1px solid ${border}` }}>
          <div>
            <h1 className="text-2xl font-black" style={{ color: textMain }}>{t('scheduleTitle')}</h1>
            <p className="text-sm mt-0.5" style={{ color: textMuted }}>{t('scheduleSubtitle')}</p>
          </div>
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 20px rgba(99,102,241,0.35)' }}>
            <Plus size={18} /> {t('addEvent')}
          </button>
        </div>

        <div className="p-8">
          {/* Week grid */}
          <div className="grid grid-cols-7 gap-3">
            {DAY_KEYS.map(day => {
              const dayEvents = events.filter(e => e.day === day).sort((a, b) => a.start.localeCompare(b.start));
              const isToday = day === todayKey;
              return (
                <div key={day} className="rounded-2xl overflow-hidden" style={{ background: cardBg, border: `1px solid ${isToday ? 'rgba(99,102,241,0.4)' : border}` }}>
                  {/* Day header */}
                  <div className="px-3 py-3 text-center"
                    style={{ background: isToday ? 'rgba(99,102,241,0.15)' : 'transparent', borderBottom: `1px solid ${border}` }}>
                    <p className="text-xs font-bold uppercase tracking-wide" style={{ color: isToday ? '#818cf8' : textMuted }}>
                      {t(day).slice(0, 3)}
                    </p>
                    {isToday && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mx-auto mt-1" />}
                  </div>

                  {/* Events */}
                  <div className="p-2 space-y-2 min-h-[120px]">
                    {dayEvents.length === 0 ? (
                      <p className="text-xs text-center pt-4" style={{ color: textMuted, opacity: 0.5 }}>—</p>
                    ) : (
                      dayEvents.map(ev => {
                        const col = EVENT_COLORS[ev.type] || EVENT_COLORS.lecture;
                        return (
                          <div key={ev.id} className="p-2 rounded-xl group cursor-default"
                            style={{ background: col.bg, border: `1px solid ${col.border}` }}>
                            <p className="text-xs font-bold mb-1 line-clamp-2" style={{ color: col.text }}>{ev.title}</p>
                            <div className="flex items-center gap-1 text-xs" style={{ color: col.text, opacity: 0.7 }}>
                              <Clock size={9} />{ev.start}–{ev.end}
                            </div>
                            {ev.location && (
                              <div className="flex items-center gap-1 text-xs mt-0.5" style={{ color: col.text, opacity: 0.6 }}>
                                <MapPin size={9} />{ev.location}
                              </div>
                            )}
                            <button onClick={() => handleDelete(ev.id)}
                              className="mt-1.5 opacity-0 group-hover:opacity-100 text-xs px-1.5 py-0.5 rounded transition-all"
                              style={{ background: 'rgba(239,68,68,0.2)', color: '#fca5a5' }}>✕</button>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}>
          <div className="w-full max-w-md rounded-2xl p-8" style={{ background: cardBg, border: `1px solid ${border}` }}>
            <div className="flex items-center justify-between mb-7">
              <h2 className="text-xl font-bold" style={{ color: textMain }}>{t('addEvent')}</h2>
              <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: inputBg, color: textMuted }}><X size={16} /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('eventTitle')}</label>
                <input type="text" required className="w-full px-4 py-3 rounded-xl outline-none"
                  style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain }}
                  value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>Day</label>
                  <select className="w-full px-4 py-3 rounded-xl outline-none appearance-none"
                    style={{ background: isDark ? '#1e1e35' : '#ffffff', border: `1px solid ${inputBorder}`, color: isDark ? '#e2e8f0' : '#1a1a2e', colorScheme: isDark ? 'dark' : 'light' }}
                    value={formData.day} onChange={e => setFormData({ ...formData, day: e.target.value })}>
                    {DAY_KEYS.map(d => <option key={d} value={d} style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{t(d)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('eventType')}</label>
                  <select className="w-full px-4 py-3 rounded-xl outline-none appearance-none"
                    style={{ background: isDark ? '#1e1e35' : '#ffffff', border: `1px solid ${inputBorder}`, color: isDark ? '#e2e8f0' : '#1a1a2e', colorScheme: isDark ? 'dark' : 'light' }}
                    value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}>
                    <option value="lecture"    style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{t('lecture')}</option>
                    <option value="labSession" style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{t('labSession')}</option>
                    <option value="studyGroup" style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{t('studyGroup')}</option>
                    <option value="selfStudy"  style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{t('selfStudy')}</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('startTime')}</label>
                  <input type="time" className="w-full px-4 py-3 rounded-xl outline-none"
                    style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain, colorScheme: isDark ? 'dark' : 'light' }}
                    value={formData.start} onChange={e => setFormData({ ...formData, start: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('endTime')}</label>
                  <input type="time" className="w-full px-4 py-3 rounded-xl outline-none"
                    style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain, colorScheme: isDark ? 'dark' : 'light' }}
                    value={formData.end} onChange={e => setFormData({ ...formData, end: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('location')}</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl outline-none"
                  style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain }}
                  value={formData.location} placeholder="e.g. Room A101"
                  onChange={e => setFormData({ ...formData, location: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: inputBg, color: textMuted }}>{t('cancel')}</button>
                <button type="submit" className="flex-1 py-3 rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>{t('save')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
