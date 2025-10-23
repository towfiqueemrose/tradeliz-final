// src/components/admin/employees/EmployeeTable.jsx
"use client";

import { useState, useEffect } from "react";
import { deleteEmployee } from "@/lib/api";
import EmployeeForm from "./EmployeeForm";

export default function EmployeeTable({ initialEmployees = [], company = null }) {
    const [employees, setEmployees] = useState([]);
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        console.log("📊 Initial employees received:", initialEmployees);
        console.log("📊 Is Array?", Array.isArray(initialEmployees));
        console.log("📊 Length:", initialEmployees?.length);
        
        if (Array.isArray(initialEmployees)) {
            setEmployees(initialEmployees);
        } else {
            console.error("❌ initialEmployees is not an array:", initialEmployees);
            setEmployees([]);
        }
    }, [initialEmployees]);

    function handleEdit(emp) {
        setEditing(emp);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function handleDelete(id) {
        if (!confirm("Are you sure you want to delete this employee?")) return;
        
        setLoading(true);
        try {
            await deleteEmployee(id);
            setEmployees(employees.filter((e) => e.id !== id));
            alert("Employee deleted successfully!");
        } catch (error) {
            console.error("Delete error:", error);
            alert("Failed to delete employee: " + error.message);
        } finally {
            setLoading(false);
        }
    }

    function handleSuccess() {
        setEditing(null);
        window.location.reload();
    }

    function cancelEdit() {
        setEditing(null);
    }

    return (
        <div className="mt-6">
            {/* Edit Form */}
            {editing && (
                <div className="mb-6 p-4 border-2 border-blue-200 rounded-lg bg-blue-50">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-blue-800">Edit Employee</h3>
                        <button
                            onClick={cancelEdit}
                            className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                            ✕ Cancel Edit
                        </button>
                    </div>
                    <EmployeeForm 
                        editingEmployee={editing} 
                        onSuccess={handleSuccess}
                        company={company}
                    />
                </div>
            )}

            {/* Employees Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 bg-gray-50 border-b">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Employees List ({employees.length} {employees.length === 1 ? 'employee' : 'employees'})
                    </h2>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Image
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Employee ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Name
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Position
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Email
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Phone
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Experience
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {employees.length > 0 ? (
                                employees.map((emp) => (
                                    <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {emp.image ? (
                                                <img 
                                                    src={emp?.image ? emp.image : "/men.jpg"}
                                                    alt={emp.name}
                                                    className="h-10 w-10 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                                    <span className="text-gray-500 text-xs font-medium">
                                                        {emp.name?.charAt(0)?.toUpperCase()}
                                                    </span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                {emp.employee_id}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{emp.name}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{emp.position}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{emp.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{emp.phone || 'N/A'}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{emp.experience_years || 0} years</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => handleEdit(emp)}
                                                    disabled={loading}
                                                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(emp.id)}
                                                    disabled={loading}
                                                    className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    {loading ? 'Deleting...' : 'Delete'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={8} className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center justify-center">
                                            <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                            </svg>
                                            <p className="text-lg font-medium text-gray-900 mb-2">No employees found</p>
                                            <p className="text-sm text-gray-500">Add your first employee using the form above</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}