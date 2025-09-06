// src/app/admin/transactions/page.tsx
'use client';
import { useState, useEffect } from 'react';
import DataTable from '@/components/admin/DataTable';

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        fetchTransactions();
    }, [currentPage]);

    const fetchTransactions = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/admin/transactions');
            const data = await response.json();

            if (data.success) {
                setTransactions(data.data);
            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const getCookie = (name: string) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop()?.split(';').shift();
    };

    const handleResend = async (transactionId: number) => {
        if (confirm('Resend order robux cookies?')) {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/transactions/${transactionId}/resend`,
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${getCookie('auth_token')}`
                    }
                }
            );
            if (response.ok) {
                alert('Order resent successfully');
                fetchTransactions();
            }
        }
    };

    const columns = [
        { key: 'invoice', label: 'Invoice' },
        { key: 'username', label: 'Username' },
        { key: 'product_type', label: 'Type' },
        { key: 'amount', label: 'Amount' },
        { key: 'robux', label: 'Robux' },
        { key: 'status', label: 'Status' },
        { key: 'created_at', label: 'Date' }
    ];

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input
                        type="text"
                        placeholder="Search invoice..."
                        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
                    />
                    <select className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black">
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="processing">Processing</option>
                        <option value="success">Success</option>
                        <option value="failed">Failed</option>
                    </select>
                    <input
                        type="date"
                        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
                    />
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                        Filter
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow">
                <div className="p-6 text-black">
                    <DataTable
                        columns={columns}
                        data={transactions}
                        serverSide={true}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>
        </div>
    );
}
