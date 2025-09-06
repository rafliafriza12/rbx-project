// src/app/admin/layout.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

interface MenuItem {
    title: string;
    icon: string;
    href: string;
}

const menuItems: MenuItem[] = [
    { title: 'Dashboard', icon: '📊', href: '/admin/dashboard' },
    { title: 'Transaksi', icon: '📦', href: '/admin/transactions' },
    { title: 'Users', icon: '👥', href: '/admin/users' },
    { title: 'Produk Robux', icon: '🎮', href: '/admin/products' },
    { title: 'Gamepass', icon: '🎯', href: '/admin/gamepass' },
    { title: 'Metode Pembayaran', icon: '💳', href: '/admin/payment-methods' },
    { title: 'Pengaturan', icon: '⚙️', href: '/admin/settings' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [userName, setUserName] = useState('');

    useEffect(() => {
        // Get user name from cookie
        const cookies = document.cookie.split(';');
        const userNameCookie = cookies.find(c => c.trim().startsWith('user_name='));
        if (userNameCookie) {
            setUserName(decodeURIComponent(userNameCookie.split('=')[1]));
        }
    }, []);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
        document.cookie = 'user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
        document.cookie = 'user_name=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
        router.push('/login');
    };

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 transition-all duration-300 ease-in-out`}>
                <div className="flex h-full flex-col">
                    {/* Logo */}
                    <div className="flex h-16 items-center justify-between px-6 border-b border-slate-800">
                        <h2 className={`text-white font-bold text-xl ${!sidebarOpen && 'hidden'}`}>
                            RBX Admin
                        </h2>
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="text-gray-400 hover:text-white"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d={sidebarOpen ? "M11 19l-7-7 7-7m8 14l-7-7 7-7" : "M13 5l7 7-7 7M5 5l7 7-7 7"} />
                            </svg>
                        </button>
                    </div>

                    {/* User Info */}
                    <div className="px-6 py-4 border-b border-slate-800">
                        <p className={`text-gray-400 text-sm ${!sidebarOpen && 'hidden'}`}>Welcome back,</p>
                        <p className={`text-white font-semibold ${!sidebarOpen && 'hidden'}`}>{userName || 'Admin'}</p>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-3 py-4">
                        {menuItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center px-3 py-3 mb-1 rounded-lg transition-colors ${pathname === item.href
                                        ? 'bg-blue-600 text-white'
                                        : 'text-gray-400 hover:bg-slate-800 hover:text-white'
                                    }`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span className={`ml-3 ${!sidebarOpen && 'hidden'}`}>{item.title}</span>
                            </Link>
                        ))}
                    </nav>

                    {/* Logout */}
                    <div className="px-3 py-4 border-t border-slate-800">
                        <button
                            onClick={handleLogout}
                            className="flex items-center w-full px-3 py-3 text-gray-400 hover:bg-slate-800 hover:text-white rounded-lg transition-colors"
                        >
                            <span className="text-xl">🚪</span>
                            <span className={`ml-3 ${!sidebarOpen && 'hidden'}`}>Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="bg-white shadow-sm border-b border-gray-200">
                    <div className="px-6 py-4">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl font-semibold text-gray-800">
                                {menuItems.find(item => item.href === pathname)?.title || 'Dashboard'}
                            </h1>

                            {/* Notification & Profile */}
                            <div className="flex items-center space-x-4">
                                <button className="relative p-2 text-gray-600 hover:text-gray-900">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                    </svg>
                                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                                        3
                                    </span>
                                </button>

                                <div className="relative group">
                                    <button className="flex items-center">
                                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                                            {userName.charAt(0).toUpperCase() || 'A'}
                                        </div>
                                    </button>

                                    {/* Dropdown Menu */}
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                                        <a href="/admin/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                            My Profile
                                        </a>
                                        <a href="/admin/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                            Settings
                                        </a>
                                        <hr className="my-2" />
                                        <button
                                            onClick={handleLogout}
                                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50">
                    <div className="container mx-auto px-6 py-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}