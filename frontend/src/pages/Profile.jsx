import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LanguageContext';
import { User, Mail, GraduationCap, Building, CheckCircle, Sun, Moon, Languages } from 'lucide-react';

export default function Profile() {
  const { isDark, toggleTheme } = useTheme();
  const { t, language, toggleLanguage } = useLang();

  const bg       = isDark ? '#0f0f1a' : '#f8f9fc';
  const cardBg   = isDark ? '#1a1a2e' : '#ffffff';
  const textMain = isDark ? '#ffffff'  : '#1a1a2e';
  const textMuted= isDark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)';
  const border   = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
  const inputBg  = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
  const inputBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.12)';

  const fullName = localStorage.getItem('fullName') || 'Ulas Ulusoy';
  const username = localStorage.getItem('username') || 'ulas';
  const email = localStorage.getItem('email') || 'ulas@university.edu';
  const studentId = localStorage.getItem('studentId') || '40472';
  const department = localStorage.getItem('department') || 'Computer Science';

  const [profileData, setProfileData] = useState({
    fullName,
    email,
    studentId,
    department,
    year: '2024–2025',
    username,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('fullName', profileData.fullName);
    localStorage.setItem('email', profileData.email);
    localStorage.setItem('studentId', profileData.studentId);
    localStorage.setItem('department', profileData.department);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="flex min-h-screen" style={{ background: bg }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="px-8 py-6" style={{ borderBottom: `1px solid ${border}` }}>
          <h1 className="text-2xl font-black" style={{ color: textMain }}>{t('profileTitle')}</h1>
          <p className="text-sm mt-0.5" style={{ color: textMuted }}>{t('profileSubtitle')}</p>
        </div>

        <div className="p-8 max-w-3xl space-y-6">
          {/* Avatar card */}
          <div className="p-6 rounded-2xl flex items-center gap-6" style={{ background: cardBg, border: `1px solid ${border}` }}>
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-black flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 30px rgba(99,102,241,0.4)' }}>
              {profileData.fullName?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-black mb-1" style={{ color: textMain }}>{profileData.fullName}</h2>
              <p style={{ color: '#818cf8', fontWeight: 600, marginBottom: '4px' }}>@{profileData.username}</p>
              <p className="text-sm" style={{ color: textMuted }}>{t('studentID')}: {profileData.studentId}</p>
            </div>
          </div>

          {/* Success banner */}
          {saved && (
            <div className="p-4 rounded-xl flex items-center gap-3 text-sm font-semibold"
              style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)', color: '#22c55e' }}>
              <CheckCircle size={18} /> {t('success')} {t('saveChanges')}
            </div>
          )}

          {/* Personal Info form */}
          <div className="p-6 rounded-2xl" style={{ background: cardBg, border: `1px solid ${border}` }}>
            <h3 className="text-base font-bold mb-5" style={{ color: textMain }}>{t('personalInfo')}</h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: 'fullName', label: t('fullName'), icon: User },
                  { key: 'email',    label: t('email'),    icon: Mail },
                ].map(({ key, label, icon: Icon }) => (
                  <div key={key}>
                    <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{label}</label>
                    <div className="relative">
                      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5" style={{ color: textMuted }} />
                      <input type="text" className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                        style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain }}
                        value={profileData[key]}
                        onChange={e => setProfileData({ ...profileData, [key]: e.target.value })} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: 'studentId',  label: t('studentId'),  icon: GraduationCap },
                  { key: 'department', label: t('department'),  icon: Building },
                ].map(({ key, label, icon: Icon }) => (
                  <div key={key}>
                    <label className="block text-sm font-semibold mb-2" style={{ color: textMuted }}>{label}</label>
                    <div className="relative">
                      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5" style={{ color: textMuted }} />
                      <input type="text" className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                        style={{ background: inputBg, border: `1px solid ${inputBorder}`, color: textMain }}
                        value={profileData[key]}
                        onChange={e => setProfileData({ ...profileData, [key]: e.target.value })} />
                    </div>
                  </div>
                ))}
              </div>
              <button type="submit"
                className="px-6 py-3 rounded-xl text-sm font-bold text-white transition-all"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 20px rgba(99,102,241,0.3)' }}>
                {t('saveChanges')}
              </button>
            </form>
          </div>

          {/* Preferences */}
          <div className="p-6 rounded-2xl" style={{ background: cardBg, border: `1px solid ${border}` }}>
            <h3 className="text-base font-bold mb-5" style={{ color: textMain }}>{t('preferences')}</h3>
            <div className="space-y-4">
              {/* Theme toggle */}
              <div className="flex items-center justify-between py-3" style={{ borderBottom: `1px solid ${border}` }}>
                <div className="flex items-center gap-3">
                  {isDark ? <Moon size={18} color="#818cf8" /> : <Sun size={18} color="#f59e0b" />}
                  <div>
                    <p className="text-sm font-semibold" style={{ color: textMain }}>{t('theme')}</p>
                    <p className="text-xs" style={{ color: textMuted }}>{isDark ? t('darkMode') : t('lightMode')}</p>
                  </div>
                </div>
                <button onClick={toggleTheme}
                  className="relative w-12 h-6 rounded-full transition-all"
                  style={{ background: isDark ? '#6366f1' : 'rgba(0,0,0,0.15)' }}>
                  <div className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
                    style={{ left: isDark ? '26px' : '2px', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
                </button>
              </div>

              {/* Language toggle */}
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <Languages size={18} color="#818cf8" />
                  <div>
                    <p className="text-sm font-semibold" style={{ color: textMain }}>{t('language')}</p>
                    <p className="text-xs" style={{ color: textMuted }}>{language === 'EN' ? 'English' : 'Polski'}</p>
                  </div>
                </div>
                <button onClick={toggleLanguage}
                  className="px-4 py-1.5 rounded-xl text-sm font-bold transition-all"
                  style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)' }}>
                  {language === 'EN' ? '🇵🇱 Switch to PL' : '🇬🇧 Switch to EN'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
