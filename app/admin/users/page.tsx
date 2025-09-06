// src/app/admin/users/page.tsx
'use client';

import { create } from 'domain';
import { cookies } from 'next/headers';
import { useState, useEffect } from 'react';

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    role: string;
    phone?: string;
    created_at: string;
    status: string;
    total_purchases?: number;
    referral_code?: string;
    discount_percentage?: number;
    cookies?: string;
    robux?: number;
}

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [activeTab, setActiveTab] = useState('buyers');
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        email: '',
        role: 'buyer',
        phone: '',
        password: '',
        discount_percentage: '0',
        referral_code: '',
        cookies: '',
        robux: '0'
    });

    useEffect(() => {
        fetchUsers();
    }, [activeTab]);

    const fetchUsers = async () => {
        setLoading(true);
        // Mock data
        const allUsers = [
            // Buyers
            {
                id: 1,
                name: 'John Doe',
                username: 'johndoe',
                email: 'john@example.com',
                role: 'buyer',
                phone: '081234567890',
                created_at: '2025-01-10',
                status: 'active',
                total_purchases: 15,
                referral_code: 'JOHN123'
            },
            {
                id: 2,
                name: 'Jane Smith',
                username: 'janesmith',
                email: 'jane@example.com',
                role: 'buyer',
                phone: '081234567891',
                created_at: '2025-01-09',
                status: 'active',
                total_purchases: 8,
                referral_code: 'JANE456',
                discount_percentage: 5
            },
            // Admins
            {
                id: 3,
                name: 'Admin User',
                username: 'admin',
                email: 'admin@rbx.com',
                role: 'admin',
                phone: '081234567892',
                created_at: '2025-01-01',
                status: 'active'
            },
            {
                id: 4,
                name: 'Super Admin',
                username: 'superadmin',
                email: 'super@rbx.com',
                role: 'superadmin',
                phone: '081234567893',
                created_at: '2025-01-01',
                status: 'active'
            },
            //Stock robux accounts
            {
                id: 5,
                name: 'Robux Stock 1',
                username: 'robuxstock1',
                email: 'robuxstock1@gmail.com',
                cookies: 'robuxstock1_cookie_value_here',
                robux: 1000000,
                role: 'stock',
                created_at: '2025-01-01',
                status: 'active'
            },
            {
                id: 6,
                name: 'Robux Stock 2',
                username: 'robuxstock2',
                email: 'robuxstock2@gmail.com',
                cookies: 'robuxstock2_cookie_value_here',
                robux: 500000,
                role: 'stock',
                created_at: '2025-01-01',
                status: 'active'
            },
            {
                id: 7,
                name: 'Robux Stock 3',
                username: 'robuxstock3',
                email: 'robuxstock3@gmail.com',
                cookies: 'robuxstock3_cookie_value_here',
                robux: 250000,
                role: 'stock',
                created_at: '2025-01-05',
                status: 'inactive'
            },
        ];

        const filteredUsers = allUsers.filter(user => {
            if (activeTab === 'buyers') {
                return user.role === 'buyer';
            } else if (activeTab === 'stock') {
                return user.role === 'stock';
            } else {
                return user.role === 'admin' || user.role === 'superadmin';
            }
        });

        setUsers(filteredUsers);
        setLoading(false);
    };

    const handleEdit = (user: User) => {
        setSelectedUser(user);
        setFormData({
            name: user.name,
            username: user.username,
            email: user.email,
            role: user.role,
            phone: user.phone || '',
            password: '',
            discount_percentage: user.discount_percentage?.toString() || '0',
            referral_code: user.referral_code || '',
            cookies: user.cookies || '',
            robux: user.robux?.toString() || '0'
        });
        setShowModal(true);
    };

    const handleDelete = async (userId: number, userRole: string) => {
        if (userRole === 'superadmin') {
            alert('Superadmin cannot be deleted!');
            return;
        }
        if (confirm('Are you sure you want to delete this user?')) {
            setUsers(users.filter(u => u.id !== userId));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setShowModal(false);
        fetchUsers();
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const buyerColumns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'username', label: 'Username' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'total_purchases', label: 'Purchases' },
        { key: 'referral_code', label: 'Referral' },
        { key: 'status', label: 'Status' },
        { key: 'created_at', label: 'Joined' }
    ];

    const adminColumns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'username', label: 'Username' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        { key: 'phone', label: 'Phone' },
        { key: 'status', label: 'Status' },
        { key: 'created_at', label: 'Created' }
    ];

    const stockColumns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Account Name' },
        { key: 'username', label: 'Username' },
        { key: 'email', label: 'Email' },
        { key: 'robux', label: 'Robux Balance' },
        { key: 'cookies', label: 'Cookie Status' },
        { key: 'status', label: 'Status' },
        { key: 'created_at', label: 'Added Date' }
    ];

    const getColumns = () => {
        if (activeTab === 'buyers') return buyerColumns;
        if (activeTab === 'stock') return stockColumns;
        return adminColumns;
    };

    const formatRobux = (amount: number) => {
        return new Intl.NumberFormat('id-ID').format(amount);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                    <p className="mt-1 text-sm text-gray-600">Manage buyers, admins, and stock accounts</p>
                </div>
                <button
                    onClick={() => {
                        setSelectedUser(null);
                        setFormData({
                            name: '',
                            username: '',
                            email: '',
                            role: activeTab === 'buyers' ? 'buyer' : activeTab === 'stock' ? 'stock' : 'admin',
                            phone: '',
                            password: '',
                            discount_percentage: '0',
                            referral_code: '',
                            cookies: '',
                            robux: '0'
                        });
                        setShowModal(true);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add {activeTab === 'buyers' ? 'Buyer' : activeTab === 'stock' ? 'Stock Account' : 'Admin'}
                </button>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow">
                <div className="border-b">
                    <nav className="flex -mb-px">
                        <button
                            onClick={() => {
                                setActiveTab('buyers');
                                setSearchTerm('');
                            }}
                            className={`py-2 px-6 text-sm font-medium ${activeTab === 'buyers'
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <span className="mr-2">👥</span>
                            Buyers ({users.filter(u => u.role === 'buyer').length})
                        </button>
                        <button
                            onClick={() => {
                                setActiveTab('admins');
                                setSearchTerm('');
                            }}
                            className={`py-2 px-6 text-sm font-medium ${activeTab === 'admins'
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <span className="mr-2">🛡️</span>
                            Admins ({users.filter(u => u.role === 'admin' || u.role === 'superadmin').length})
                        </button>
                        <button
                            onClick={() => {
                                setActiveTab('stock');
                                setSearchTerm('');
                            }}
                            className={`py-2 px-6 text-sm font-medium ${activeTab === 'stock'
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <span className="mr-2">💎</span>
                            Stock Accounts ({users.filter(u => u.role === 'stock').length})
                        </button>
                    </nav>
                </div>

                {/* Stats for current tab */}
                <div className="p-6 border-b bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {activeTab === 'buyers' ? (
                            <>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Total Buyers</p>
                                    <p className="text-2xl font-bold">{users.length}</p>
                                </div>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Active</p>
                                    <p className="text-2xl font-bold text-green-600">{users.filter(u => u.status === 'active').length}</p>
                                </div>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">With Referrals</p>
                                    <p className="text-2xl font-bold text-blue-600">{users.filter(u => u.referral_code).length}</p>
                                </div>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Total Purchases</p>
                                    <p className="text-2xl font-bold text-purple-600">{users.reduce((sum, u) => sum + (u.total_purchases || 0), 0)}</p>
                                </div>
                            </>
                        ) : activeTab === 'stock' ? (
                            <>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Total Accounts</p>
                                    <p className="text-2xl font-bold">{users.length}</p>
                                </div>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Active Accounts</p>
                                    <p className="text-2xl font-bold text-green-600">{users.filter(u => u.status === 'active').length}</p>
                                </div>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Total Robux</p>
                                    <p className="text-2xl font-bold text-blue-600">
                                        {formatRobux(users.reduce((sum, u) => sum + (u.robux || 0), 0))}
                                    </p>
                                </div>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Avg. Balance</p>
                                    <p className="text-2xl font-bold text-purple-600">
                                        {formatRobux(Math.floor(users.reduce((sum, u) => sum + (u.robux || 0), 0) / users.length || 0))}
                                    </p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Total Admins</p>
                                    <p className="text-2xl font-bold">{users.length}</p>
                                </div>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Superadmins</p>
                                    <p className="text-2xl font-bold text-red-600">{users.filter(u => u.role === 'superadmin').length}</p>
                                </div>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Regular Admins</p>
                                    <p className="text-2xl font-bold text-purple-600">{users.filter(u => u.role === 'admin').length}</p>
                                </div>
                                <div className="bg-white rounded-lg p-4 border">
                                    <p className="text-sm text-gray-600">Active</p>
                                    <p className="text-2xl font-bold text-green-600">{users.filter(u => u.status === 'active').length}</p>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Search */}
                <div className="p-6 border-b">
                    <input
                        type="text"
                        placeholder={`Search ${activeTab}...`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full md:w-64 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
                    />
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 text-black">
                        <thead className="bg-gray-50">
                            <tr>
                                {getColumns().map((column) => (
                                    <th
                                        key={column.key}
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        {column.label}
                                    </th>
                                ))}
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50">
                                    {activeTab === 'buyers' ? (
                                        <>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.id}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
                                                        {user.name.charAt(0)}
                                                    </div>
                                                    <div className="ml-3">
                                                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                                        {user.discount_percentage && (
                                                            <p className="text-xs text-green-600">Reseller {user.discount_percentage}%</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.username}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.email}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.phone}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className="font-semibold">{user.total_purchases || 0}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <code className="bg-gray-100 px-2 py-1 rounded text-xs">{user.referral_code || '-'}</code>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.created_at}</td>
                                        </>
                                    ) : activeTab === 'stock' ? (
                                        <>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.id}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center text-white font-semibold">
                                                        💎
                                                    </div>
                                                    <div className="ml-3">
                                                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.username}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.email}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="font-semibold text-blue-600">
                                                    R$ {formatRobux(user.robux || 0)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.cookies ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                    }`}>
                                                    {user.cookies ? 'Valid' : 'Invalid'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.created_at}</td>
                                        </>
                                    ) : (
                                        <>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.id}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-400 to-purple-600 flex items-center justify-center text-white font-semibold">
                                                        {user.name.charAt(0)}
                                                    </div>
                                                    <div className="ml-3">
                                                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.username}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.email}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.role === 'superadmin' ? 'bg-red-100 text-red-800' : 'bg-purple-100 text-purple-800'
                                                    }`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.phone}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">{user.created_at}</td>
                                        </>
                                    )}
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button
                                            onClick={() => handleEdit(user)}
                                            className="text-blue-600 hover:text-blue-900 mr-3"
                                        >
                                            Edit
                                        </button>
                                        {user.role !== 'superadmin' && (
                                            <button
                                                onClick={() => handleDelete(user.id, user.role)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 text-black">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                        <h3 className="text-lg font-semibold mb-4">
                            {selectedUser ? `Edit ${activeTab === 'buyers' ? 'Buyer' : activeTab === 'stock' ? 'Stock Account' : 'Admin'}` : `Add New ${activeTab === 'buyers' ? 'Buyer' : activeTab === 'stock' ? 'Stock Account' : 'Admin'}`}
                        </h3>
                        <form onSubmit={handleSubmit}>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.username}
                                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {activeTab === 'admins' && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                                        <select
                                            value={formData.role}
                                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                            disabled={selectedUser?.role === 'superadmin'}
                                        >
                                            <option value="admin">Admin</option>
                                            {!selectedUser && <option value="superadmin">Superadmin</option>}
                                        </select>
                                    </div>
                                )}

                                {activeTab === 'stock' && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Robux Balance</label>
                                            <input
                                                type="number"
                                                min="0"
                                                value={formData.robux}
                                                onChange={(e) => setFormData({ ...formData, robux: e.target.value })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                                placeholder="Enter robux amount"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Cookie Value</label>
                                            <textarea
                                                value={formData.cookies}
                                                onChange={(e) => setFormData({ ...formData, cookies: e.target.value })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                                rows={3}
                                                placeholder="Paste Roblox cookie here..."
                                            />
                                        </div>
                                    </>
                                )}

                                {(activeTab === 'buyers' || activeTab === 'admins') && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                        <input
                                            type="text"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                )}

                                {activeTab === 'buyers' && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Referral Code</label>
                                            <input
                                                type="text"
                                                value={formData.referral_code}
                                                onChange={(e) => setFormData({ ...formData, referral_code: e.target.value.toUpperCase() })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                                placeholder="AUTO-GENERATED"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Discount % (Reseller)</label>
                                            <input
                                                type="number"
                                                min="0"
                                                max="100"
                                                value={formData.discount_percentage}
                                                onChange={(e) => setFormData({ ...formData, discount_percentage: e.target.value })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                    </>
                                )}

                                {!selectedUser && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            {activeTab === 'stock' ? 'Password (Optional)' : 'Password'}
                                        </label>
                                        <input
                                            type="password"
                                            required={activeTab !== 'stock' && !selectedUser}
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="mt-6 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    {selectedUser ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}