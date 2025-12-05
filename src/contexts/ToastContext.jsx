import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within ToastProvider');
    }
    return context;
};

const ToastIcon = ({ type }) => {
    switch (type) {
        case 'success':
            return <CheckCircle size={18} color="#10b981" />;
        case 'error':
            return <AlertCircle size={18} color="#f43f5e" />;
        case 'info':
        default:
            return <Info size={18} color="#3b82f6" />;
    }
};

const Toast = ({ toast, onClose }) => {
    const bgColor = {
        success: 'rgba(16, 185, 129, 0.1)',
        error: 'rgba(244, 63, 94, 0.1)',
        info: 'rgba(59, 130, 246, 0.1)'
    }[toast.type] || 'rgba(59, 130, 246, 0.1)';

    const borderColor = {
        success: 'rgba(16, 185, 129, 0.3)',
        error: 'rgba(244, 63, 94, 0.3)',
        info: 'rgba(59, 130, 246, 0.3)'
    }[toast.type] || 'rgba(59, 130, 246, 0.3)';

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '14px 16px',
            background: bgColor,
            border: `1px solid ${borderColor}`,
            borderRadius: '10px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
            animation: 'slideIn 0.3s ease'
        }}>
            <ToastIcon type={toast.type} />
            <span style={{ flex: 1, fontSize: '14px', color: 'var(--text-primary)' }}>
                {toast.message}
            </span>
            <button
                onClick={() => onClose(toast.id)}
                style={{
                    background: 'none',
                    border: 'none',
                    padding: '4px',
                    cursor: 'pointer',
                    color: 'var(--text-dim)',
                    display: 'flex'
                }}
            >
                <X size={16} />
            </button>
        </div>
    );
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = 'info', duration = 4000) => {
        const id = Date.now() + Math.random();
        const toast = { id, message, type };

        setToasts(prev => [...prev, toast]);

        if (duration > 0) {
            setTimeout(() => {
                setToasts(prev => prev.filter(t => t.id !== id));
            }, duration);
        }

        return id;
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    const toast = {
        success: (message, duration) => addToast(message, 'success', duration),
        error: (message, duration) => addToast(message, 'error', duration),
        info: (message, duration) => addToast(message, 'info', duration)
    };

    return (
        <ToastContext.Provider value={toast}>
            {children}

            {/* Toast container */}
            <div style={{
                position: 'fixed',
                bottom: '24px',
                right: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                zIndex: 1000,
                maxWidth: '400px'
            }}>
                {toasts.map(t => (
                    <Toast key={t.id} toast={t} onClose={removeToast} />
                ))}
            </div>

            {/* Animation keyframes */}
            <style>{`
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateX(100%);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
            `}</style>
        </ToastContext.Provider>
    );
};
