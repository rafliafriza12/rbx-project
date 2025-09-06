// src/app/admin/gamepass/page.tsx
'use client';

import { useState, useEffect } from 'react';

interface Gamepass {
    id: number;
    game_name: string;
    item_name: string;
    category: string;
    price: number;
    stock: number;
    sold: number;
    status: string;
    image?: string;
}

export default function GamepassPage() {
    const [items, setItems] = useState<Gamepass[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Gamepass | null>(null);
    const [filter, setFilter] = useState({ game: '', category: '', search: '' });
    const [formData, setFormData] = useState({
        game_name: '',
        item_name: '',
        category: '',
        price: '',
        stock: '',
        status: 'active'
    });

    const games = ['Blox Fruits', 'Adopt Me', 'Pet Simulator X', 'Brookhaven', 'Murder Mystery 2'];
    const categories = ['Weapons', 'Pets', 'Vehicles', 'Currency', 'Boosts', 'Other'];

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        const mockData: Gamepass[] = [
            {
                id: 1,
                game_name: 'Blox Fruits',
                item_name: '2x Mastery',
                category: 'Boosts',
                price: 450000,
                stock: 10,
                sold: 45,
                status: 'active'
            },
            {
                id: 2,
                game_name: 'Adopt Me',
                item_name: 'Mega Neon Fly Ride',
                category: 'Pets',
                price: 280000,
                stock: 5,
                sold: 23,
                status: 'active'
            },
            {
                id: 3,
                game_name: 'Pet Simulator X',
                item_name: 'Huge Cat',
                category: 'Pets',
                price: 350000,
                stock: 3,
                sold: 67,
                status: 'active'
            },
            {
                id: 4,
                game_name: 'Murder Mystery 2',
                item_name: 'Godly Knife Set',
                category: 'Weapons',
                price: 150000,
                stock: 8,
                sold: 89,
                status: 'active'
            }
        ];
        setItems(mockData);
        setLoading(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setShowModal(false);
        fetchItems();
    };

    const handleDelete = async (id: number) => {
        if (confirm('Delete this gamepass item?')) {
            setItems(items.filter(item => item.id !== id));
        }
    };

    const filteredItems = items.filter(item => {
        return (
            (!filter.game || item.game_name === filter.game) &&
            (!filter.category || item.category === filter.category) &&
            (!filter.search || item.item_name.toLowerCase().includes(filter.search.toLowerCase()))
        );
    });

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
                    <h2 className="text-2xl font-bold text-gray-900">Gamepass Items</h2>
                    <p className="mt-1 text-sm text-gray-600">Manage gamepass items for various Roblox games</p>
                </div>
                <button
                    onClick={() => {
                        setSelectedItem(null);
                        setFormData({
                            game_name: '',
                            item_name: '',
                            category: '',
                            price: '',
                            stock: '',
                            status: 'active'
                        });
                        setShowModal(true);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Item
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="bg-purple-100 rounded-lg p-3">
                            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Total Items</p>
                            <p className="text-2xl font-bold text-black">{items.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="bg-green-100 rounded-lg p-3">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Total Games</p>
                            <p className="text-2xl font-bold text-black">{games.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="bg-blue-100 rounded-lg p-3">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">In Stock</p>
                            <p className="text-2xl font-bold text-black">{items.reduce((sum, item) => sum + item.stock, 0)}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="bg-yellow-100 rounded-lg p-3">
                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Total Sold</p>
                            <p className="text-2xl font-bold text-black">{items.reduce((sum, item) => sum + item.sold, 0)}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-black">
                    <input
                        type="text"
                        placeholder="Search items..."
                        value={filter.search}
                        onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                        value={filter.game}
                        onChange={(e) => setFilter({ ...filter, game: e.target.value })}
                        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">All Games</option>
                        {games.map(game => (
                            <option key={game} value={game}>{game}</option>
                        ))}
                    </select>
                    <select
                        value={filter.category}
                        onChange={(e) => setFilter({ ...filter, category: e.target.value })}
                        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    <button
                        onClick={() => setFilter({ game: '', category: '', search: '' })}
                        className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
                    >
                        Clear Filters
                    </button>
                </div>
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 text-black">
                {filteredItems.map((item) => (
                    <div key={item.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                        <div className="h-40 bg-gradient-to-br from-purple-400 to-blue-500 rounded-t-lg flex items-center justify-center">
                            <svg className="w-20 h-20 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                            </svg>
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-lg">{item.item_name}</h3>
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                    }`}>
                                    {item.status}
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">{item.game_name}</p>
                            <p className="text-xs text-gray-500 mb-3">{item.category}</p>

                            <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Price:</span>
                                    <span className="font-semibold">Rp {item.price.toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Stock:</span>
                                    <span className={`font-semibold ${item.stock < 5 ? 'text-red-600' : ''}`}>{item.stock}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Sold:</span>
                                    <span className="font-semibold">{item.sold}</span>
                                </div>
                            </div>

                            <div className="mt-4 flex space-x-2">
                                <button
                                    onClick={() => {
                                        setSelectedItem(item);
                                        setFormData({
                                            game_name: item.game_name,
                                            item_name: item.item_name,
                                            category: item.category,
                                            price: item.price.toString(),
                                            stock: item.stock.toString(),
                                            status: item.status
                                        });
                                        setShowModal(true);
                                    }}
                                    className="flex-1 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="flex-1 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 text-black">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <h3 className="text-lg font-semibold mb-4">
                            {selectedItem ? 'Edit Item' : 'Add New Item'}
                        </h3>
                        <form onSubmit={handleSubmit}>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Game</label>
                                    <select
                                        required
                                        value={formData.game_name}
                                        onChange={(e) => setFormData({ ...formData, game_name: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select Game</option>
                                        {games.map(game => (
                                            <option key={game} value={game}>{game}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.item_name}
                                        onChange={(e) => setFormData({ ...formData, item_name: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select
                                        required
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Price (IDR)</label>
                                        <input
                                            type="number"
                                            required
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                                        <input
                                            type="number"
                                            required
                                            value={formData.stock}
                                            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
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
                                    {selectedItem ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}