// src/components/admin/DataTable.tsx
interface Column {
    key: string;
    label: string;
}

interface DataTableProps {
    columns: Column[];
    data: any[];
    serverSide?: boolean;
    onPageChange?: (page: number) => void;
}

export default function DataTable({ columns, data, serverSide = true, onPageChange }: DataTableProps) {
    const getStatusBadge = (status: string) => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800',
            paid: 'bg-blue-100 text-blue-800',
            processing: 'bg-purple-100 text-purple-800',
            success: 'bg-green-100 text-green-800',
            failed: 'bg-red-100 text-red-800',
            expired: 'bg-gray-100 text-gray-800'
        };

        return (
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[status.toLowerCase()] || styles.pending}`}>
                {status}
            </span>
        );
    };

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {columns.map((column) => (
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
                    {data.map((row, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                            {columns.map((column) => (
                                <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {column.key === 'status' ? getStatusBadge(row[column.key]) : row[column.key]}
                                </td>
                            ))}
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                                <button className="text-green-600 hover:text-green-900">Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {serverSide && (
                <div className="px-6 py-3 bg-gray-50 border-t flex items-center justify-between">
                    <div className="text-sm text-gray-700">
                        Showing 1 to 10 of 100 entries
                    </div>
                    <div className="flex space-x-1">
                        <button className="px-3 py-1 border rounded hover:bg-gray-100">Previous</button>
                        <button className="px-3 py-1 border rounded bg-blue-600 text-white">1</button>
                        <button className="px-3 py-1 border rounded hover:bg-gray-100">2</button>
                        <button className="px-3 py-1 border rounded hover:bg-gray-100">3</button>
                        <button className="px-3 py-1 border rounded hover:bg-gray-100">Next</button>
                    </div>
                </div>
            )}
        </div>
    );
}