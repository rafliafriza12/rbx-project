// contexts/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';
// import { authService } from '../service/api';
import { toast } from 'react-toastify';

interface User {
    id: number;
    username: string;
    name: string;
    email: string;
    phone?: string;
    role: 'buyer' | 'admin' | 'superadmin';
    is_admin: boolean;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    login: async () => { },
    logout: async () => { },
    checkAuth: async () => { }
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    // Check authentication on mount
    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const token = Cookies.get('token');
            const savedUser = Cookies.get('user');

            if (token && savedUser) {
                setUser(JSON.parse(savedUser));
            } else if (token) {
                // If only token exists, fetch user data
                const response = await authService.getCurrentUser();
                if (response.success) {
                    setUser(response.data);
                    Cookies.set('user', JSON.stringify(response.data), { expires: 7 });
                }
            }
        } catch (error) {
            console.error('Auth check failed:', error);
            Cookies.remove('token');
            Cookies.remove('user');
        } finally {
            setLoading(false);
        }
    };

    const login = async (username: string, password: string) => {
        try {
            setLoading(true);
            const response = await authService.login(username, password);

            if (response.success) {
                const { user, token } = response.data;

                // Save to cookies
                Cookies.set('token', token, { expires: 7 });
                Cookies.set('user', JSON.stringify(user), { expires: 7 });

                // Update state
                setUser(user);

                // Show success message
                toast.success(`Welcome back, ${user.name}!`);

                // Redirect based on role
                if (user.is_admin) {
                    // Admin atau Superadmin -> Dashboard Admin
                    router.push('/admin/dashboard');
                } else {
                    // Buyer -> Home/Dashboard
                    router.push('/dashboard');
                }
            }
        } catch (error: any) {
            toast.error(error.message || 'Login failed');
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await authService.logout();
            setUser(null);
            toast.success('Logout successful');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, checkAuth }}>
            {children}
        </AuthContext.Provider>
    );
};