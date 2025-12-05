import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, BarChart3, Settings, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const NavItem = ({ icon: Icon, label, path, isActive, onClick }) => (
    <Link to={path} className={`nav-item ${isActive ? 'active' : ''}`} onClick={onClick} aria-current={isActive ? 'page' : undefined}>
        <Icon size={18} strokeWidth={2} aria-hidden="true" />
        <span>{label}</span>
    </Link>
);

export default function Layout({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const closeMobileMenu = () => setMobileMenuOpen(false);

    const userInitial = user?.name?.[0] || user?.email?.[0] || 'U';

    return (
        <div className="app-layout">
            {/* Mobile menu overlay */}
            <div
                className={`sidebar-overlay ${mobileMenuOpen ? 'open' : ''}`}
                onClick={closeMobileMenu}
                aria-hidden="true"
            />

            {/* Sidebar */}
            <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`} role="navigation" aria-label="Main navigation">
                {/* Logo */}
                <div style={{ padding: '24px 20px', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            background: 'var(--accent-blue)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '16px',
                            fontWeight: '700',
                            color: 'white'
                        }} aria-hidden="true">
                            G
                        </div>
                        <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>
                            Grind Buddy
                        </span>
                    </Link>
                    {/* Mobile close button */}
                    <button
                        onClick={closeMobileMenu}
                        className="btn-ghost"
                        style={{ padding: '8px', display: 'none' }}
                        aria-label="Close menu"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav style={{ padding: '12px 0', flex: 1 }} aria-label="Primary">
                    <NavItem icon={LayoutDashboard} label="Dashboard" path="/app" isActive={location.pathname === '/app'} onClick={closeMobileMenu} />
                    <NavItem icon={BookOpen} label="Logbook" path="/app/logbook" isActive={location.pathname === '/app/logbook'} onClick={closeMobileMenu} />
                    <NavItem icon={BarChart3} label="Analytics" path="/app/analytics" isActive={location.pathname === '/app/analytics'} onClick={closeMobileMenu} />
                    <NavItem icon={Settings} label="Settings" path="/app/settings" isActive={location.pathname === '/app/settings'} onClick={closeMobileMenu} />
                </nav>

                {/* User */}
                <div style={{ padding: '16px', borderTop: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '13px',
                            fontWeight: '600',
                            color: 'white',
                            textTransform: 'uppercase'
                        }} aria-hidden="true">
                            {userInitial}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{
                                fontSize: '13px',
                                fontWeight: '500',
                                color: 'var(--text-primary)',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                            }}>
                                {user?.name || user?.email || 'User'}
                            </div>
                            <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Free Plan</div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="btn-ghost"
                            style={{ padding: '6px' }}
                            title="Sign out"
                            aria-label="Sign out"
                        >
                            <LogOut size={16} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Mobile menu button */}
            <button
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
            >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Main Content */}
            <main className="main-content" role="main">
                <div className="content-container">
                    {children}
                </div>
            </main>
        </div>
    );
}
