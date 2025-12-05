import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { Zap, Mail, Lock, User, ArrowRight, AlertCircle, Check, X } from 'lucide-react';

const PasswordRequirement = ({ met, text }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
        {met ? (
            <Check size={14} color="#10b981" />
        ) : (
            <X size={14} color="var(--text-dim)" />
        )}
        <span style={{ color: met ? '#10b981' : 'var(--text-dim)' }}>{text}</span>
    </div>
);

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, register } = useAuth();
    const navigate = useNavigate();
    const toast = useToast();

    // Password validation
    const passwordChecks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password)
    };
    const passwordValid = Object.values(passwordChecks).every(Boolean);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!isLogin && !passwordValid) {
            setError('Please meet all password requirements');
            return;
        }

        setLoading(true);

        try {
            if (isLogin) {
                await login(email, password);
                toast.success('Welcome back!');
            } else {
                await register(email, password, name);
                toast.success('Account created successfully!');
            }
            navigate('/app');
        } catch (err) {
            setError(err.message);
            toast.error(err.message);
        }

        setLoading(false);
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '400px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-light)',
                borderRadius: '16px',
                padding: '40px'
            }}>
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: '#3b82f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 16px'
                    }}>
                        <Zap size={24} color="#fff" />
                    </div>
                    <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
                        {isLogin ? 'Welcome back' : 'Create account'}
                    </h1>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                        {isLogin ? 'Sign in to continue your grind' : 'Start tracking your LeetCode progress'}
                    </p>
                </div>

                {/* Error */}
                {error && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px 16px',
                        background: 'rgba(244, 63, 94, 0.1)',
                        border: '1px solid rgba(244, 63, 94, 0.2)',
                        borderRadius: '8px',
                        marginBottom: '20px'
                    }}>
                        <AlertCircle size={16} color="#f43f5e" />
                        <span style={{ fontSize: '14px', color: '#f43f5e' }}>{error}</span>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                                Name
                            </label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your name"
                                    style={{
                                        width: '100%',
                                        padding: '12px 12px 12px 44px',
                                        background: 'var(--bg-primary)',
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        color: 'var(--text-primary)',
                                        fontSize: '14px'
                                    }}
                                />
                            </div>
                        </div>
                    )}

                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                            Email
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                autoComplete="email"
                                style={{
                                    width: '100%',
                                    padding: '12px 12px 12px 44px',
                                    background: 'var(--bg-primary)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: 'var(--text-primary)',
                                    fontSize: '14px'
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: isLogin ? '24px' : '16px' }}>
                        <label style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                            Password
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                autoComplete={isLogin ? 'current-password' : 'new-password'}
                                style={{
                                    width: '100%',
                                    padding: '12px 12px 12px 44px',
                                    background: 'var(--bg-primary)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: 'var(--text-primary)',
                                    fontSize: '14px'
                                }}
                            />
                        </div>
                    </div>

                    {/* Password requirements for registration */}
                    {!isLogin && password.length > 0 && (
                        <div style={{
                            padding: '12px',
                            background: 'var(--bg-primary)',
                            borderRadius: '8px',
                            marginBottom: '24px',
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '8px'
                        }}>
                            <PasswordRequirement met={passwordChecks.length} text="8+ characters" />
                            <PasswordRequirement met={passwordChecks.uppercase} text="Uppercase" />
                            <PasswordRequirement met={passwordChecks.lowercase} text="Lowercase" />
                            <PasswordRequirement met={passwordChecks.number} text="Number" />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading || (!isLogin && !passwordValid)}
                        style={{
                            width: '100%',
                            padding: '14px',
                            background: loading || (!isLogin && !passwordValid) ? 'var(--bg-tertiary)' : '#3b82f6',
                            color: loading || (!isLogin && !passwordValid) ? 'var(--text-dim)' : '#fff',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: loading || (!isLogin && !passwordValid) ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            transition: 'all 0.2s'
                        }}
                    >
                        {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
                        {!loading && <ArrowRight size={18} />}
                    </button>
                </form>

                {/* Toggle */}
                <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--text-muted)' }}>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button
                        onClick={() => { setIsLogin(!isLogin); setError(''); setPassword(''); }}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#3b82f6',
                            cursor: 'pointer',
                            fontWeight: '500'
                        }}
                    >
                        {isLogin ? 'Sign up' : 'Sign in'}
                    </button>
                </p>

                {/* Back to landing */}
                <div style={{ textAlign: 'center', marginTop: '16px' }}>
                    <Link to="/" style={{ fontSize: '13px', color: 'var(--text-dim)', textDecoration: 'none' }}>
                        ← Back to home
                    </Link>
                </div>
            </div>
        </div>
    );
}
