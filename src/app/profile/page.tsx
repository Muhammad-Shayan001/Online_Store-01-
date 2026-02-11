"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  User,
  Package,
  Settings,
  MapPin,
  LogOut,
  ChevronRight,
  CreditCard,
  Bell,
  Heart,
  Calendar,
  Phone,
  Mail,
  Edit2,
  Trash2,
  Plus,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { updateProfile, addAddress, deleteAddress, getUserOrders } from "@/lib/profileActions";
import { toast } from "react-hot-toast";
import { useRecentlyViewed } from "@/context/RecentlyViewedContext";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const { recentlyViewed, clearHistory } = useRecentlyViewed();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  const [orders, setOrders] = useState<any[]>([]);
  const [isOrdersLoading, setIsOrdersLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      const fetchOrders = async () => {
        setIsOrdersLoading(true);
        const data = await getUserOrders();
        setOrders(data);
        setIsOrdersLoading(false);
      };
      fetchOrders();
    }
  }, [status, router]);

  const tabs = [
    { id: "overview", label: "Overview", icon: User },
    { id: "orders", label: "My Orders", icon: Package },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-black">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 mt-4">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="lg:w-1/4">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-sm border border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 font-bold text-xl overflow-hidden relative group">
                  {session?.user?.image ? (
                    <img src={session.user.image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    session?.user?.name?.[0]?.toUpperCase()
                  )}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900 dark:text-white truncate max-w-[150px]">
                    {session?.user?.name}
                  </h2>
                  <p className="text-sm text-zinc-500 truncate max-w-[150px]">{session?.user?.email}</p>
                </div>
              </div>

              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${activeTab === tab.id
                      ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400"
                      : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800/50"
                      }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div layoutId="activeTab" className="ml-auto">
                        <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    )}
                  </button>
                ))}
              </nav>

              <div className="mt-8 pt-8 border-t border-zinc-100 dark:border-zinc-800">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-sm border border-zinc-100 dark:border-zinc-800 min-h-[600px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === "overview" && (
                    <Overview
                      session={session}
                      orders={orders}
                      recentlyViewed={recentlyViewed}
                      clearHistory={clearHistory}
                    />
                  )}
                  {activeTab === "orders" && <Orders orders={orders} isLoading={isOrdersLoading} />}
                  {activeTab === "addresses" && <Addresses />}
                  {activeTab === "settings" && <SettingsTab session={session} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}

function Overview({
  session,
  orders,
  recentlyViewed,
  clearHistory
}: {
  session: any,
  orders: any[],
  recentlyViewed: any[],
  clearHistory: () => void
}) {
  const stats = [
    { label: "Total Orders", value: orders.length.toString(), icon: Package, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Total Spent", value: `$${orders.reduce((acc, o) => acc + o.total, 0).toFixed(2)}`, icon: CreditCard, color: "text-emerald-500", bg: "bg-emerald-50" },
    { label: "Active Orders", value: orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length.toString(), icon: Bell, color: "text-amber-500", bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-12">
      <div>
        <h3 className="text-2xl font-bold dark:text-white tracking-tight">Profile Overview</h3>
        <p className="text-zinc-500 mt-1 text-sm">Manage your account and view your activities at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-800/30 border border-zinc-100 dark:border-zinc-800/50">
            <div className={`w-12 h-12 rounded-xl ${stat.bg} dark:bg-zinc-800 flex items-center justify-center mb-4 shadow-sm`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <p className="text-xs font-black uppercase tracking-widest text-zinc-400">{stat.label}</p>
            <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <div className="pt-8 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-lg font-bold dark:text-white">Recently Viewed</h4>
            <button
              onClick={clearHistory}
              className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-red-500 transition-colors"
            >
              Clear History
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-2 px-2 scrollbar-hide">
            {recentlyViewed.map((product) => (
              <a
                key={product.id}
                href={`/product/${product.id}`}
                className="flex-shrink-0 w-32 group"
              >
                <div className="aspect-square rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 overflow-hidden mb-2 group-hover:scale-[1.02] transition-transform">
                  <img src={product.image} alt={product.title} className="w-full h-full object-contain p-4" />
                </div>
                <p className="text-[10px] font-bold text-zinc-900 dark:text-white truncate">{product.title}</p>
                <p className="text-[9px] font-black text-indigo-600">${product.price.toFixed(2)}</p>
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 pt-8 border-t border-zinc-100 dark:border-zinc-800">
        <h4 className="text-lg font-bold mb-4 dark:text-white tracking-tight">Account Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 group hover:border-indigo-100 dark:hover:border-indigo-900/30 transition-all">
            <Mail className="w-5 h-5 text-indigo-500" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Email Address</p>
              <p className="text-sm font-medium dark:text-zinc-300">{session?.user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 group hover:border-indigo-100 dark:hover:border-indigo-900/30 transition-all">
            <Phone className="w-5 h-5 text-indigo-500" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Phone Number</p>
              <p className="text-sm font-medium dark:text-zinc-300">Not provided</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Orders({ orders, isLoading }: { orders: any[], isLoading: boolean }) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-20">
        <Package className="w-16 h-16 text-zinc-300 mx-auto mb-4" />
        <h3 className="text-xl font-bold dark:text-white">No orders yet</h3>
        <p className="text-zinc-500 mt-2">When you place an order, it will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold dark:text-white">My Orders</h3>
      </div>

      <div className="space-y-4">
        {orders.map((order, i) => (
          <div key={order._id} className="group p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 hover:border-indigo-100 dark:hover:border-indigo-900/30 transition-all duration-300">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-zinc-400" />
                </div>
                <div>
                  <p className="text-sm font-bold dark:text-white">Order #{order._id.slice(-6).toUpperCase()}</p>
                  <p className="text-xs text-zinc-500">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${order.status === 'Delivered' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' :
                  order.status === 'Pending' ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400' :
                    order.status === 'Cancelled' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' :
                      'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  }`}>
                  {order.status}
                </span>
                <span className="text-lg font-bold dark:text-white">${order.total.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex items-center gap-6 pt-4 border-t border-zinc-50 dark:border-zinc-800">
              <div className="flex -space-x-3">
                {order.items.slice(0, 3).map((item: any, idx: number) => (
                  <div key={idx} className="w-10 h-10 rounded-lg border-2 border-white dark:border-zinc-900 bg-zinc-100 dark:bg-zinc-800 overflow-hidden ring-1 ring-zinc-200 dark:ring-zinc-800 relative">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                ))}
                {order.items.length > 3 && (
                  <div className="w-10 h-10 rounded-lg border-2 border-white dark:border-zinc-900 bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-[10px] font-bold dark:text-white ring-1 ring-zinc-200 dark:ring-zinc-800">
                    +{order.items.length - 3}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function Addresses() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold dark:text-white">Shipping Addresses</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 dark:shadow-none">
          <Plus className="w-4 h-4" /> Add New
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1].map((i) => (
          <div key={i} className="p-6 rounded-2xl border-2 border-indigo-600 bg-white dark:bg-zinc-900 relative">
            <span className="absolute top-4 right-4 px-2 py-0.5 bg-indigo-100 text-indigo-600 text-[10px] font-bold rounded uppercase">Default</span>
            <div className="flex items-start gap-3 mb-4">
              <MapPin className="w-5 h-5 text-indigo-600 mt-1" />
              <div>
                <p className="font-bold dark:text-white">Home</p>
                <p className="text-sm text-zinc-500 mt-1 leading-relaxed">
                  123 Luxury Street, Fashion Avenue<br />
                  New York, NY 10001
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
              <button className="text-xs font-bold text-zinc-400 hover:text-zinc-600 flex items-center gap-1 transition-colors">
                <Edit2 className="w-3 h-3" /> Edit
              </button>
              <button className="text-xs font-bold text-red-400 hover:text-red-600 flex items-center gap-1 transition-colors">
                <Trash2 className="w-3 h-3" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsTab({ session }: { session: any }) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold dark:text-white">General Settings</h3>
        <p className="text-zinc-500 mt-1">Configure your personal information and preferences.</p>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Full Name</label>
            <input
              type="text"
              defaultValue={session?.user?.name}
              className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none dark:text-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email Address</label>
            <input
              type="email"
              defaultValue={session?.user?.email}
              disabled
              className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border-none cursor-not-allowed opacity-60 text-zinc-500"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Phone</label>
            <input type="tel" placeholder="+1 (555) 000-0000" className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none dark:text-white" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Date of Birth</label>
            <div className="relative">
              <input type="date" className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border-none focus:ring-2 focus:ring-indigo-500 transition-all outline-none dark:text-white" />
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 dark:shadow-none active:scale-95">
            Save Changes
          </button>
        </div>
      </form>

      <div className="pt-8 border-t border-zinc-100 dark:border-zinc-800">
        <h4 className="text-lg font-bold text-red-500 mb-4">Danger Zone</h4>
        <div className="p-6 rounded-2xl border border-red-100 dark:border-red-900/20 bg-red-50/30 dark:bg-red-900/10">
          <p className="text-sm text-zinc-600 dark:text-red-400 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
          <button className="px-6 py-2 border-2 border-red-500 text-red-500 rounded-xl text-sm font-bold hover:bg-red-500 hover:text-white transition-all">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
