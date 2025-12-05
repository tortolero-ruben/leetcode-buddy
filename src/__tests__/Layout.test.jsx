import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Mock the auth context
vi.mock('@/contexts/AuthContext', () => ({
    useAuth: () => ({
        user: { id: 1, email: 'test@example.com', name: 'Test' },
        isAuthenticated: true,
        loading: false,
        logout: vi.fn()
    }),
    getAuthHeader: () => ({ Authorization: 'Bearer test' })
}));

// Mock toast context
vi.mock('@/contexts/ToastContext', () => ({
    useToast: () => ({
        success: vi.fn(),
        error: vi.fn(),
        info: vi.fn()
    })
}));

// Import after mocks
import Layout from '../components/Layout';

describe('Layout Component', () => {
    const renderLayout = (children = <div>Test Content</div>) => {
        return render(
            <MemoryRouter>
                <Layout>{children}</Layout>
            </MemoryRouter>
        );
    };

    it('should render the sidebar with navigation', () => {
        renderLayout();

        expect(screen.getByText('Grind Buddy')).toBeInTheDocument();
        expect(screen.getByText('Dashboard')).toBeInTheDocument();
        expect(screen.getByText('Logbook')).toBeInTheDocument();
        expect(screen.getByText('Analytics')).toBeInTheDocument();
        expect(screen.getByText('Settings')).toBeInTheDocument();
    });

    it('should render children content', () => {
        renderLayout(<div>Custom Content</div>);

        expect(screen.getByText('Custom Content')).toBeInTheDocument();
    });

    it('should display user information', () => {
        renderLayout();

        // User name or email should be displayed
        expect(screen.getByText('Test')).toBeInTheDocument();
    });

    it('should have a logout button', () => {
        renderLayout();

        const logoutButton = screen.getByTitle('Sign out');
        expect(logoutButton).toBeInTheDocument();
    });
});
