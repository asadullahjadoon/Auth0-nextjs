"use client";

import { useState } from "react";
import Sidebar from "@/app/Siderbar/page";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";

export default function OrdersPage() {
  const [orders] = useState([
    {
      id: 1,
      orderNo: "ORD-001",
      customer: "Ahmed Ali",
      items: 3,
      status: "Delivered",
      date: "2024-01-28",
      amount: "$250.00",
      statusColor: "bg-green-100 text-green-800",
    },
    {
      id: 2,
      orderNo: "ORD-002",
      customer: "Fatima Khan",
      items: 2,
      status: "In Transit",
      date: "2024-01-29",
      amount: "$180.50",
      statusColor: "bg-blue-100 text-blue-800",
    },
    {
      id: 3,
      orderNo: "ORD-003",
      customer: "Hassan Malik",
      items: 5,
      status: "Pending",
      date: "2024-01-30",
      amount: "$420.75",
      statusColor: "bg-yellow-100 text-yellow-800",
    },
    {
      id: 4,
      orderNo: "ORD-004",
      customer: "Aisha Siddiqui",
      items: 1,
      status: "Delivered",
      date: "2024-01-27",
      amount: "$95.00",
      statusColor: "bg-green-100 text-green-800",
    },
    {
      id: 5,
      orderNo: "ORD-005",
      customer: "Mohammad Saeed",
      items: 4,
      status: "In Transit",
      date: "2024-01-29",
      amount: "$310.00",
      statusColor: "bg-blue-100 text-blue-800",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });


  return (
    <div className="main flex h-screen">
      <Auth0Provider>
        <Sidebar />
      </Auth0Provider>
      
      <div className="dashboard w-4/5 bg-gray-100 text-gray-800 overflow-y-auto">
        <div className="w-full p-6">
          <div className="bg-white rounded-lg shadow">
        {/* Header */}
        <div className="border-b p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
              <p className="text-gray-600 mt-1">Manage and track all customer orders</p>
            </div>
            <div className="flex items-center gap-3 ml-8">
              <div className="flex-1 max-w-xs">
                <input
                  type="text"
                  placeholder="Search by order no. or customer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="relative">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition font-medium text-gray-700"
                >
                  🔽 Filters
                </button>
                {showFilters && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                    <div className="p-4">
                      <p className="text-sm font-semibold text-gray-900 mb-3">Filter by Status</p>
                      <div className="space-y-2">
                        <button
                          onClick={() => {
                            setStatusFilter(null);
                            setShowFilters(false);
                          }}
                          className={`block w-full text-left px-3 py-2 rounded ${!statusFilter ? 'bg-blue-100 text-blue-900 font-medium' : 'hover:bg-gray-100'}`}
                        >
                          All
                        </button>
                        <button
                          onClick={() => {
                            setStatusFilter('Delivered');
                            setShowFilters(false);
                          }}
                          className={`block w-full text-left px-3 py-2 rounded ${statusFilter === 'Delivered' ? 'bg-green-100 text-green-900 font-medium' : 'hover:bg-gray-100'}`}
                        >
                          Delivered
                        </button>
                        <button
                          onClick={() => {
                            setStatusFilter('In Transit');
                            setShowFilters(false);
                          }}
                          className={`block w-full text-left px-3 py-2 rounded ${statusFilter === 'In Transit' ? 'bg-blue-100 text-blue-900 font-medium' : 'hover:bg-gray-100'}`}
                        >
                          In Transit
                        </button>
                        <button
                          onClick={() => {
                            setStatusFilter('Pending');
                            setShowFilters(false);
                          }}
                          className={`block w-full text-left px-3 py-2 rounded ${statusFilter === 'Pending' ? 'bg-yellow-100 text-yellow-900 font-medium' : 'hover:bg-gray-100'}`}
                        >
                          Pending
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 p-6 border-b">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-gray-600 text-sm font-medium">Total Orders</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{filteredOrders.length}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-gray-600 text-sm font-medium">Delivered</p>
            <p className="text-2xl font-bold text-green-600 mt-1">
              {filteredOrders.filter((o) => o.status === "Delivered").length}
            </p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-gray-600 text-sm font-medium">In Transit</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">
              {filteredOrders.filter((o) => o.status === "In Transit").length}
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-gray-600 text-sm font-medium">Pending</p>
            <p className="text-2xl font-bold text-yellow-600 mt-1">
              {filteredOrders.filter((o) => o.status === "Pending").length}
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Order No.
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      {order.orderNo}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      <span className="bg-gray-100 px-3 py-1 rounded-full">{order.items}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{order.date}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      {order.amount}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button className="text-blue-600 hover:text-blue-800 font-medium">
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                    No orders found matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        </div>
      </div>
      </div>
    </div>
  );
}
