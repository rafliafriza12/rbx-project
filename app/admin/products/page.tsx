// src/app/admin/products/page.tsx
'use client';

import { useState, useEffect } from 'react';

interface Product {
    id: number;
    name: string;
    robux_amount: number;
    price: number;
    discount: number;
    type: string;
    status: string;
    stock?: number;
    sold: number;
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [activeTab, setActiveTab] = useState('gamepass');
    const [formData, setFormData] = useState({
        name: '',
        robux_amount: '',
        price: '',
        discount: '0',
        type: 'gamepass',
        status: 'active',
        stock: ''
    });

    useEffect(() => {
        fetchProducts();
    }, [activeTab]);

    const fetchProducts = async () => {
        // Mock data
        const mockProducts = [
            {
                id: 1,
                name: 'Robux Package 100',
                robux_amount: 100,
                price: 15000,
                discount: 10,
                type: 'gamepass',
                status: 'active',
                sold: 245
            },
            {
                id: 2,
                name: 'Robux Package 500',
                robux_amount: 500,
                price: 70000,
                discount: 15,
                type: 'gamepass',
                status: 'active',
                sold: 189
            },
            {
                id: 3,
                name: 'Robux Package 1000',
                robux_amount: 1000,
                price: 135000,
                discount: 20,
                type: 'gamepass',
                status: 'active',
                sold: 98
            },
            {
                id: 4,
                name: 'Robux Login 100',
                robux_amount: 100,
                price: 14000,
                discount: 5,
                type: 'login',
                status: 'active',
                stock: 50,
                sold: 67
            }
        ];

        setProducts(mockProducts.filter(p =>
            activeTab === 'gamepass' ? p.type === 'gamepass' : p.type === 'login'
        ));
        setLoading(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // API call to create/update product
        setShowModal(false);
        fetchProducts();
    };

    const handleDelete = async (productId: number) => {
        if (confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== productId));
        }
    };

    const calculateFinalPrice = (price: number, discount: number) => {
        return price - (price * discount / 100);
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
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
                    <h2 className="text-2xl font-bold text-gray-900">Produk Robux</h2>
                    <p className="mt-1 text-sm text-gray-600">Manage Robux packages and pricing</p>
                </div>
                <button
                    onClick={() => {
                        setSelectedProduct(null);
                        setFormData({
                            name: '',
                            robux_amount: '',
                            price: '',
                            discount: '0',
                            type: activeTab,
                            status: 'active',
                            stock: ''
                        });
                        setShowModal(true);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Product
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="bg-blue-100 rounded-lg p-3">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Total Products</p>
                            <p className="text-2xl font-bold text-black">{products.length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="bg-green-100 rounded-lg p-3">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Active</p>
                            <p className="text-2xl font-bold text-black">{products.filter(p => p.status === 'active').length}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="bg-purple-100 rounded-lg p-3">
                            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Total Sold</p>
                            <p className="text-2xl font-bold text-black">{products.reduce((sum, p) => sum + p.sold, 0)}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="bg-yellow-100 rounded-lg p-3">
                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm text-gray-600">Revenue</p>
                            <p className="text-xl font-bold text-black">
                                {formatCurrency(products.reduce((sum, p) => sum + (p.price * p.sold), 0))}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow">
                <div className="border-b">
                    <nav className="flex -mb-px">
                        <button
                            onClick={() => setActiveTab('gamepass')}
                            className={`py-2 px-6 text-sm font-medium ${activeTab === 'gamepass'
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            Robux Gamepass
                        </button>
                        <button
                            onClick={() => setActiveTab('login')}
                            className={`py-2 px-6 text-sm font-medium ${activeTab === 'login'
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            Robux Login
                        </button>
                    </nav>
                </div>

                {/* Products Grid */}
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-black">
                        {products.map((product) => (
                            <div key={product.id} className="bg-gray-50 rounded-lg p-4 hover:shadow-lg transition-shadow">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-semibold text-lg">{product.name}</h3>
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${product.status === 'active'
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-gray-100 text-gray-800'
                                        }`}>
                                        {product.status}
                                    </span>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Robux:</span>
                                        <span className="font-bold text-blue-600">{product.robux_amount} R$</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Price:</span>
                                        <span className="font-semibold">{formatCurrency(product.price)}</span>
                                    </div>
                                    {product.discount > 0 && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Discount:</span>
                                            <span className="text-red-600 font-semibold">{product.discount}%</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Final Price:</span>
                                        <span className="font-bold text-green-600">
                                            {formatCurrency(calculateFinalPrice(product.price, product.discount))}
                                        </span>
                                    </div>
                                    {product.stock !== undefined && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Stock:</span>
                                            <span className={`font-semibold ${product.stock < 10 ? 'text-red-600' : ''}`}>
                                                {product.stock}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Sold:</span>
                                        <span className="font-semibold">{product.sold}</span>
                                    </div>
                                </div>

                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => {
                                            setSelectedProduct(product);
                                            setFormData({
                                                name: product.name,
                                                robux_amount: product.robux_amount.toString(),
                                                price: product.price.toString(),
                                                discount: product.discount.toString(),
                                                type: product.type,
                                                status: product.status,
                                                stock: product.stock?.toString() || ''
                                            });
                                            setShowModal(true);
                                        }}
                                        className="flex-1 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="flex-1 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Modal */}
            {
                showModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 text-black">
                        <div className="bg-white rounded-lg p-6 w-full max-w-md">
                            <h3 className="text-lg font-semibold mb-4">
                                {selectedProduct ? 'Edit Product' : 'Add New Product'}
                            </h3>
                            <form onSubmit={handleSubmit}>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Robux Amount</label>
                                            <input
                                                type="number"
                                                required
                                                value={formData.robux_amount}
                                                onChange={(e) => setFormData({ ...formData, robux_amount: e.target.value })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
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
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Discount (%)</label>
                                            <input
                                                type="number"
                                                min="0"
                                                max="100"
                                                value={formData.discount}
                                                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                            <select
                                                value={formData.status}
                                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                            </select>
                                        </div>
                                    </div>
                                    {activeTab === 'login' && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                                            <input
                                                type="number"
                                                value={formData.stock}
                                                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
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
                                        {selectedProduct ? 'Update' : 'Create'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )
            }
        </div >
    );
}