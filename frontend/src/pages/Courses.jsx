import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LanguageContext';
import { Plus, X, BookOpen, User, Star } from 'lucide-react';

const GRADE_COLORS = { 'A': '#22c55e', 'B': '#6366f1', 'C': '#f59e0b', 'D': '#f97316', 'F': '#ef4444', 'N/A': '#6b7280' };

export default function Courses() {
  const { isDark } = useTheme();
  const { t } = useLang();

  const bg      = isDark ? '#0f0f1a' : '#f8f9fc';
  const cardBg  = isDark ? '#1a1a2e' : '#ffffff';
  const textMain = isDark ? '#ffffff' : '#1a1a2e';
  const textMuted= isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)';
  const border  = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
  const inputBg  = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
  const inputBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.12)';

  const [courses, setCourses] = useState([
    { id: 1, name: 'Web Development', code: 'CS401', instructor: 'Dr. Smith', credits: 6, grade: 'A', status: 'active' },
    { id: 2, name: 'Data Structures', code: 'CS302', instructor: 'Prof. Johnson', credits: 5, grade: 'B', status: 'active' },
    { id: 3, name: 'Software Engineering', code: 'CS450', instructor: 'Dr. Williams', credits: 6, grade: 'A', status: 'active' },
    { id: 4, name: 'Database Systems', code: 'CS310', instructor: 'Prof. Davis', credits: 4, grade: 'B', status: 'active' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', code: '', instructor: '', credits: 3, grade: 'N/A', status: 'active' });

  const handleAdd = (e) => {
    e.preventDefault();
    setCourses([...courses, { ...formData, id: Date.now(), credits: Number(formData.credits) }]);
    setFormData({ name: '', code: '', instructor: '', credits: 3, grade: 'N/A', status: 'active' });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm(t('delete') + '?')) setCourses(courses.filter(c => c.id !== id));
  };

  const totalCredits = courses.reduce((s, c) => s + c.credits, 0);

  return (
    <div className="flex min-h-screen" style={{ background: bg }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="px-8 py-6 flex items-center justify-between" style={{ borderBottom: `1px solid ${border}` }}>
          <div>
            <h1 className="text-2xl font-black" style={{ color: textMain }}>{t('coursesTitle')}</h1>
            <p className="text-sm mt-0.5" style={{ color: textMuted }}>{t('coursesSubtitle')}</p>
          </div>
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 20px rgba(99,102,241,0.35)' }}>
            <Plus size={18} /> {t('addCourse')}
          </button>
        </div>

        <div className="p-8">
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Total Courses', value: courses.length, color: '#6366f1' },
              { label: 'Total Credits', value: totalCredits, color: '#8b5cf6' },
              { label: 'Active Courses', value: courses.filter(c=>c.status==='active').length, color: '#22c55e' },
            ].map(s => (
              <div key={s.label} className="p-5 rounded-2xl" style={{ background: cardBg, border: `1px solid ${border}` }}>
                <div className="text-3xl font-black mb-1" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs" style={{ color: textMuted }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Course cards */}
          {courses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)' }}>
                <BookOpen size={36} color="#6366f1" />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: textMain }}>{t('noCourses')}</h3>
              <p className="text-sm" style={{ color: textMuted }}>{t('addFirstCourse')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {courses.map(course => (
                <div key={course.id} className="p-6 rounded-2xl group relative transition-all"
                  style={{ background: cardBg, border: `1px solid ${border}` }}>
                  {/* Grade badge */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
                    style={{ background: `${GRADE_COLORS[course.grade] || '#6b7280'}20`, color: GRADE_COLORS[course.grade] || '#6b7280', border: `1px solid ${GRADE_COLORS[course.grade] || '#6b7280'}30` }}>
                    {course.grade}
                  </div>

                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
                    <BookOpen size={20} color="#818cf8" />
                  </div>

                  <h3 className="text-lg font-bold mb-1 pr-12" style={{ color: textMain }}>{course.name}</h3>
                  <p className="text-xs font-mono mb-4" style={{ color: '#818cf8' }}>{course.code}</p>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm" style={{ color: textMuted }}>
                      <User size={13} /> {course.instructor}
                    </div>
                    <div className="flex items-center gap-2 text-sm" style={{ color: textMuted }}>
                      <Star size={13} /> {course.credits} {t('credits')}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: course.status === 'active' ? 'rgba(34,197,94,0.12)' : 'rgba(99,102,241,0.12)', color: course.status === 'active' ? '#22c55e' : '#818cf8' }}>
                      {course.status === 'active' ? t('active') : t('completed_c')}
                    </span>
                    <button onClick={() => handleDelete(course.id)}
                      className="opacity-0 group-hover:opacity-100 text-xs px-3 py-1 rounded-lg transition-all"
                      style={{ background: 'rgba(239,68,68,0.1)', color: '#fca5a5' }}>
                      {t('delete')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}>
          <div className="w-full max-w-md rounded-2xl p-8" style={{ background: cardBg, border: `1px solid ${border}` }}>
            <div className="flex items-center justify-between mb-7">
              <h2 className="text-xl font-bold" style={{ color: textMain }}>{t('addCourse')}</h2>
              <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: inputBg, color: textMuted }}><X size={16} /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              {[
                { key: 'name', label: t('courseName'), placeholder: 'e.g. Web Development', type: 'text' },
                { key: 'code', label: t('courseCode'), placeholder: 'e.g. CS401', type: 'text' },
                { key: 'instructor', label: t('instructor'), placeholder: 'e.g. Dr. Smith', type: 'text' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{f.label}</label>
                  <input type={f.type} required className="w-full px-4 py-3 rounded-xl outline-none"
                    style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain }}
                    value={formData[f.key]} placeholder={f.placeholder}
                    onChange={e => setFormData({ ...formData, [f.key]: e.target.value })} />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('credits')}</label>
                  <input type="number" min={1} max={10} className="w-full px-4 py-3 rounded-xl outline-none"
                    style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain }}
                    value={formData.credits} onChange={e => setFormData({ ...formData, credits: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{t('grade')}</label>
                  <select className="w-full px-4 py-3 rounded-xl outline-none appearance-none"
                    style={{ background: isDark ? '#1e1e35' : '#ffffff', border: `1px solid ${inputBorder}`, color: isDark ? '#e2e8f0' : '#1a1a2e', colorScheme: isDark ? 'dark' : 'light' }}
                    value={formData.grade} onChange={e => setFormData({ ...formData, grade: e.target.value })}>
                    {['N/A','A','B','C','D','F'].map(g => <option key={g} value={g} style={{ background: isDark ? '#1e1e35' : '#ffffff', color: isDark ? '#e2e8f0' : '#1a1a2e' }}>{g}</option>)}
                  </select>
                </div>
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
