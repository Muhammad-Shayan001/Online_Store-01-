"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Save, Bell, User, Trash2, AlertTriangle, Check, Package, ShoppingCart, RefreshCw, Database, Star } from "lucide-react";
import { useState } from "react";
import { clearAllProducts, clearAllOrders, resetStore, clearAllReviews, completeWebsiteReset } from "@/lib/actions";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
  const [notifications, setNotifications] = useState({
    orders: true,
    signups: true,
    stock: false
  });
  const [saved, setSaved] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetType, setResetType] = useState<'products' | 'orders' | 'reviews' | 'all' | null>(null);
  const [isResetting, setIsResetting] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const handleSave = () => {
    setSaved(true);
    toast.success("Settings saved successfully!");
    setTimeout(() => setSaved(false), 2000);
  };

  const openResetModal = (type: 'products' | 'orders' | 'reviews' | 'all') => {
    setResetType(type);
    setShowResetModal(true);
    setConfirmText("");
  };

  const handleReset = async () => {
    if (confirmText !== "DELETE") return;
    
    setIsResetting(true);
    try {
      let result;
      switch (resetType) {
        case 'products':
          result = await clearAllProducts();
          if (result.success) {
            toast.success(`Deleted ${result.deletedCount} products`);
          }
          break;
        case 'orders':
          result = await clearAllOrders();
          if (result.success) {
            toast.success(`Deleted ${result.deletedCount} orders`);
          }
          break;
        case 'reviews':
          result = await clearAllReviews();
          if (result.success) {
            toast.success(`Deleted ${result.deletedCount} reviews`);
          }
          break;
        case 'all':
          result = await completeWebsiteReset();
          if (result.success) {
            toast.success(`Website reset complete! Deleted ${result.deleted?.products} products, ${result.deleted?.orders} orders, and ${result.deleted?.reviews} reviews`);
          }
          break;
      }
      
      if (!result?.success) {
        toast.error(result?.message || "Failed to reset");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsResetting(false);
      setShowResetModal(false);
      setConfirmText("");
      setResetType(null);
    }
  };

  const resetOptions = [
    {
      type: 'products' as const,
      icon: Package,
      title: "Clear All Products",
      description: "Remove all products from the store.",
      color: "orange"
    },
    {
      type: 'orders' as const,
      icon: ShoppingCart,
      title: "Clear All Orders",
      description: "Remove all order history.",
      color: "yellow"
    },
    {
      type: 'reviews' as const,
      icon: Star,
      title: "Clear All Reviews",
      description: "Remove all customer reviews.",
      color: "blue"
    },
    {
      type: 'all' as const,
      icon: RefreshCw,
      title: "Complete Website Reset",
      description: "Delete ALL data - products, orders, and reviews. Fresh start!",
      color: "red"
    }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
         <h2 className="text-3xl font-black tracking-tight text-white mb-2">Settings</h2>
         <p className="text-zinc-400">Manage your admin preferences and store data.</p>
      </div>

      <div className="grid gap-8">
        {/* Profile Section */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 bg-slate-900 border border-zinc-800 rounded-2xl"
        >
            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-emerald-500/10 rounded-xl">
                    <User className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                     <h3 className="text-xl font-bold text-white">Profile Settings</h3>
                     <p className="text-sm text-zinc-400">Update your personal information</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Display Name</label>
                    <input type="text" defaultValue="Admin User" className="w-full bg-slate-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Email Address</label>
                    <input type="email" defaultValue="admin@luxe.com" className="w-full bg-slate-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:outline-none transition-colors" />
                </div>
            </div>
        </motion.div>

        {/* Notifications */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-8 bg-slate-900 border border-zinc-800 rounded-2xl"
        >
            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                    <Bell className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                     <h3 className="text-xl font-bold text-white">Notifications</h3>
                     <p className="text-sm text-zinc-400">Configure how you receive alerts</p>
                </div>
            </div>

            <div className="space-y-4">
                {[
                  { key: "orders", label: "Order Confirmations" },
                  { key: "signups", label: "New User Signups" },
                  { key: "stock", label: "Product Stock Alerts" }
                ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-slate-800 rounded-xl border border-zinc-700/50">
                        <span className="text-zinc-300 font-medium">{item.label}</span>
                        <button 
                          onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                          className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${notifications[item.key as keyof typeof notifications] ? 'bg-emerald-500' : 'bg-zinc-600'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${notifications[item.key as keyof typeof notifications] ? 'right-1' : 'left-1'}`} />
                        </button>
                    </div>
                ))}
            </div>
        </motion.div>

        {/* Danger Zone - Store Reset */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-gradient-to-br from-red-950/50 to-slate-900 border border-red-900/50 rounded-2xl"
        >
            <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-red-500/10 rounded-xl">
                    <Database className="w-6 h-6 text-red-500" />
                </div>
                <div>
                     <h3 className="text-xl font-bold text-white">Danger Zone</h3>
                     <p className="text-sm text-red-400">Irreversible actions - proceed with caution</p>
                </div>
            </div>

            <div className="space-y-4">
                {resetOptions.map((option) => (
                    <div key={option.type} className="flex items-center justify-between p-5 bg-slate-800/50 rounded-xl border border-zinc-700/50 hover:border-red-800/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-lg ${
                              option.color === 'red' ? 'bg-red-500/10' : 
                              option.color === 'orange' ? 'bg-orange-500/10' : 
                              option.color === 'blue' ? 'bg-blue-500/10' :
                              'bg-yellow-500/10'
                            }`}>
                                <option.icon className={`w-5 h-5 ${
                                  option.color === 'red' ? 'text-red-500' : 
                                  option.color === 'orange' ? 'text-orange-500' : 
                                  option.color === 'blue' ? 'text-blue-500' :
                                  'text-yellow-500'
                                }`} />
                            </div>
                            <div>
                                <h4 className="text-white font-semibold">{option.title}</h4>
                                <p className="text-sm text-zinc-400">{option.description}</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => openResetModal(option.type)}
                            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                                option.color === 'red' 
                                    ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30' 
                                    : option.color === 'orange'
                                    ? 'bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 border border-orange-500/30'
                                    : option.color === 'blue'
                                    ? 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/30'
                                    : 'bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 border border-yellow-500/30'
                            }`}
                        >
                            <Trash2 className="w-4 h-4 inline mr-2" />
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </motion.div>

        <div className="flex justify-end pt-4">
            <button 
              onClick={handleSave}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-colors ${saved ? 'bg-emerald-500 text-white' : 'bg-white text-black hover:bg-zinc-200'}`}
            >
                {saved ? <Check className="w-5 h-5" /> : <Save className="w-5 h-5" />}
                {saved ? 'Saved!' : 'Save Changes'}
            </button>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => !isResetting && setShowResetModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-red-900/50 rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-red-500/10 rounded-xl">
                  <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Confirm Deletion</h3>
                  <p className="text-sm text-red-400">This action cannot be undone</p>
                </div>
              </div>

              <p className="text-zinc-300 mb-6">
                {resetType === 'products' && "You are about to delete ALL products from your store."}
                {resetType === 'orders' && "You are about to delete ALL order history."}
                {resetType === 'all' && "You are about to completely reset your store, deleting ALL products and orders."}
              </p>

              <div className="mb-6">
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Type <span className="text-red-400 font-bold">DELETE</span> to confirm
                </label>
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="DELETE"
                  className="w-full bg-slate-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-red-500 focus:outline-none transition-colors"
                  disabled={isResetting}
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setShowResetModal(false)}
                  disabled={isResetting}
                  className="flex-1 px-4 py-3 rounded-xl font-semibold bg-zinc-800 text-white hover:bg-zinc-700 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReset}
                  disabled={confirmText !== "DELETE" || isResetting}
                  className="flex-1 px-4 py-3 rounded-xl font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isResetting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      Delete Forever
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

