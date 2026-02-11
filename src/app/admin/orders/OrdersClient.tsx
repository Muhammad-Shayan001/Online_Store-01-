"use client";

import { motion } from 'framer-motion';
import { Search, Filter, Eye, FileText, Clock, CheckCircle, Truck, Package, XCircle } from 'lucide-react';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { updateOrderStatus } from '@/lib/actions';

interface Order {
  _id: string;
  customer: {
    email: string;
    firstName: string;
    lastName: string;
  };
  items: {
    productId: string;
    title: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  status: string;
  createdAt: string;
}

interface OrdersClientProps {
  orders: Order[];
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "Delivered": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    case "Processing": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    case "Shipped": return "bg-purple-500/10 text-purple-500 border-purple-500/20";
    case "Pending": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    case "Cancelled": return "bg-red-500/10 text-red-500 border-red-500/20";
    default: return "bg-zinc-500/10 text-zinc-500 border-zinc-500/20";
  }
};

const getStatusIcon = (status: string) => {
    switch (status) {
      case "Delivered": return CheckCircle;
      case "Processing": return Clock;
      case "Shipped": return Truck;
      case "Pending": return Package;
      case "Cancelled": return XCircle;
      default: return Package;
    }
};

const statusOptions = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function OrdersClient({ orders: initialOrders }: OrdersClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const filteredOrders = initialOrders.filter(order => 
    order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    const res = await updateOrderStatus(orderId, newStatus);
    if (res.success) {
      startTransition(() => {
        router.refresh();
      });
    } else {
      alert(res.message);
    }
    setSelectedOrder(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-3xl font-black tracking-tight text-white mb-2">Orders</h2>
           <p className="text-zinc-400">Track and manage customer orders.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-white/5 border border-zinc-800 rounded-xl text-zinc-300 hover:bg-white/10 transition-colors text-sm font-medium">Export CSV</button>
        </div>
      </div>

       {/* Filters */}
       <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isPending ? "text-emerald-500 animate-pulse" : "text-zinc-500"}`} />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search orders, customers..." 
            className="w-full bg-slate-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3 bg-slate-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors">
          <Filter className="w-5 h-5" />
          <span>Status</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg shadow-black/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5 border-b border-white/5">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Order ID</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Customer</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Date</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Items</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Total</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Status</th>
                <th className="text-right py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-zinc-500">No orders found.</td>
                </tr>
              ) : (
                filteredOrders.map((order, i) => {
                  const StatusIcon = getStatusIcon(order.status);
                  return (
                    <motion.tr 
                      key={order._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="hover:bg-white/5 transition-colors group"
                    >
                      <td className="py-4 px-6">
                        <span className="font-mono text-white/80">#{order._id.slice(-6).toUpperCase()}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-purple-500 flex items-center justify-center text-xs font-bold text-black uppercase">
                                {order.customer.firstName?.substring(0, 1)}{order.customer.lastName?.substring(0, 1)}
                            </div>
                            <div>
                              <span className="text-white font-medium block">{order.customer.firstName} {order.customer.lastName}</span>
                              <span className="text-zinc-500 text-xs">{order.customer.email}</span>
                            </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-zinc-400 text-sm">{formatDate(order.createdAt)}</td>
                      <td className="py-4 px-6 text-zinc-400 text-sm">{order.items.length} item(s)</td>
                      <td className="py-4 px-6 font-medium text-white">${order.total.toFixed(2)}</td>
                      <td className="py-4 px-6 relative">
                        <button 
                          onClick={() => setSelectedOrder(selectedOrder === order._id ? null : order._id)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(order.status)} cursor-pointer hover:opacity-80`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {order.status}
                        </button>
                        {selectedOrder === order._id && (
                          <div className="absolute top-full left-0 mt-1 bg-slate-800 border border-zinc-700 rounded-lg shadow-xl z-10 py-1 min-w-[140px]">
                            {statusOptions.map(status => (
                              <button
                                key={status}
                                onClick={() => handleStatusChange(order._id, status)}
                                className={`w-full text-left px-3 py-2 text-sm hover:bg-white/10 ${order.status === status ? 'text-emerald-500' : 'text-zinc-300'}`}
                              >
                                {status}
                              </button>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors" title="View Details">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors" title="Download Invoice">
                            <FileText className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
