import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Sparkles, LayoutDashboard, BookOpen, Calendar, TrendingUp,
  User, LogOut, Sun, Moon, Languages
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LanguageContext';

export default function Sidebar() {
  const { isDark, toggleTheme } = useTheme();
  const { t, language, toggleLanguage } = useLang();
  const navigate = useNavigate();

  const fullName = localStorage.getItem('fullName') || localStorage.getItem('username') || 'Student';

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { to: '/courses',   icon: BookOpen,        label: t('courses') },
    { to: '/schedule',  icon: Calendar,        label: t('schedule') },
    { to: '/progress',  icon: TrendingUp,      label: t('progress') },
    { to: '/profile',   icon: User,            label: t('profile') },
  ];

  const bg = isDark ? '#1a1a2e' : '#ffffff';
  const border = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)';
  const textMuted = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.35)';
  const textMain = isDark ? '#ffffff' : '#1a1a2e';

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col py-8 px-4 h-screen sticky top-0"
      style={{ background: bg, borderRight: `1px solid ${border}` }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-3 mb-10">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 0 20px rgba(99,102,241,0.4)' }}>
          <Sparkles size={18} color="white" />
        </div>
        <span className="text-lg font-black" style={{ color: textMain }}>{t('appName')}</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all no-underline ${isActive ? 'active-nav' : ''}`}
            style={({ isActive }) => ({
              background: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
              color: isActive ? '#818cf8' : textMuted,
              border: isActive ? '1px solid rgba(99,102,241,0.2)' : '1px solid transparent',
              textDecoration: 'none',
            })}
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Controls */}
      <div className="mt-auto space-y-2">
        {/* Theme + Lang toggles */}
        <div className="flex gap-2 px-1">
          <button onClick={toggleTheme}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all"
            style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)', color: textMuted }}>
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
            {isDark ? t('lightMode') : t('darkMode')}
          </button>
          <button onClick={toggleLanguage}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all"
            style={{ background: isDark ? 'rgba(99,102,241,0.12)' : 'rgba(99,102,241,0.1)', color: '#818cf8' }}>
            <Languages size={14} />
            {language === 'EN' ? 'PL' : 'EN'}
          </button>
        </div>

        {/* User card */}
        <div className="p-3 rounded-2xl"
          style={{ background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)', border: `1px solid ${border}` }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
              {fullName?.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate" style={{ color: textMain }}>{fullName}</p>
              <p className="text-xs" style={{ color: textMuted }}>{t('studentIdLabel')}</p>
            </div>
          </div>
        </div>

        {/* Logout */}
        <button onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
          style={{ color: 'rgba(239,68,68,0.7)', border: '1px solid transparent' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <LogOut size={16} /> {t('logout')}
        </button>
      </div>
    </aside>
  );
}
