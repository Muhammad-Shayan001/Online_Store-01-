"use client";

import { motion } from 'framer-motion';
import { Search, Mail, Shield, MoreHorizontal, User, Calendar } from 'lucide-react';

const users = [
  { id: 1, name: "Alex Morgan", email: "alex@example.com", role: "Customer", status: "Active", joined: "Jan 12, 2023", spent: "$1,200.00" },
  { id: 2, name: "Admin User", email: "admin@luxe.com", role: "Admin", status: "Active", joined: "Dec 01, 2022", spent: "-" },
  { id: 3, name: "Sarah Connor", email: "sarah@future.net", role: "Customer", status: "Active", joined: "Mar 15, 2023", spent: "$340.50" },
  { id: 4, name: "Suspended User", email: "bot@spam.com", role: "Customer", status: "Suspended", joined: "Oct 10, 2023", spent: "$0.00" },
];

export default function AdminUsersPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
        <div>
           <h2 className="text-3xl font-black tracking-tight text-white mb-2">Customers</h2>
           <p className="text-zinc-400">View and manage system users.</p>
        </div>

      {/* Filters */}
       <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search details..." 
            className="w-full bg-surface border border-border rounded-xl pl-10 pr-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>

       {/* Table */}
      <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-lg shadow-black/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5 border-b border-white/5">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">User</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Role</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Status</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Joined</th>
                 <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">Total Spent</th>
                <th className="text-right py-4 px-6 text-xs font-semibold uppercase tracking-wider text-zinc-500"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user, i) => (
                <motion.tr 
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-white/5 transition-colors group"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400">
                            <User className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-white font-medium">{user.name}</p>
                            <p className="text-xs text-zinc-500">{user.email}</p>
                        </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-sm text-zinc-300">
                        {user.role === "Admin" && <Shield className="w-3 h-3 text-accent" />}
                        {user.role}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                     <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      user.status === "Active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      "bg-red-500/10 text-red-500 border-red-500/20"
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-zinc-400">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                         {user.joined}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm font-mono text-white">
                    {user.spent}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-2 hover:bg-white/10 rounded-lg text-zinc-500 hover:text-white transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

