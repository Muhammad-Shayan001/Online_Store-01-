"use client";
import { motion } from "framer-motion";
import { DollarSign, ShoppingBag, Package, TrendingUp, Activity } from "lucide-react";

interface RecentOrder {
  _id: string;
  customer?: {
    firstName?: string;
    lastName?: string;
    email?: string;
  };
  total?: number;
  status?: string;
}

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  monthlyOrders: number;
  recentOrders: RecentOrder[];
}

export default function DashboardClient({ stats }: { stats: DashboardStats }) {
  const statCards = [
    { 
      label: "Total Revenue", 
      value: `$${stats.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, 
      icon: DollarSign, 
      trend: "+20.1% from last month" 
    },
    { 
      label: "Total Orders", 
      value: stats.totalOrders.toString(), 
      icon: ShoppingBag, 
      trend: `${stats.monthlyOrders} this month` 
    },
    { 
      label: "Products", 
      value: stats.totalProducts.toString(), 
      icon: Package, 
      trend: "Active in catalog" 
    },
    { 
      label: "Active Now", 
      value: "12", 
      icon: Activity, 
      trend: "Users browsing" 
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-3xl font-black tracking-tight text-foreground mb-2">Dashboard</h2>
           <p className="text-muted-foreground">Overview of your store performance.</p>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors shadow-lg shadow-black/20"
          >
            <div className="flex items-center justify-between space-y-0 pb-4">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <div className="p-2 bg-primary/10 rounded-lg">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <p className="text-xs text-primary mt-2 font-medium flex items-center gap-1">
               <TrendingUp className="w-3 h-3" /> {stat.trend}
            </p>
          </motion.div>
        ))}
      </div>
       
       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="col-span-4 rounded-2xl bg-card border border-border p-6 h-[400px] shadow-lg shadow-black/20"
          >
             <h3 className="text-lg font-bold text-foreground mb-6">Revenue Analysis</h3>
             <div className="h-[300px] flex items-center justify-center text-muted-foreground bg-primary/5 rounded-xl border border-dashed border-border">
                <p>Chart Component Integration Here</p>
             </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="col-span-3 rounded-2xl bg-card border border-border p-6 h-[400px] shadow-lg shadow-black/20"
          >
             <h3 className="text-lg font-bold text-foreground mb-6">Recent Orders</h3>
             <div className="space-y-4">
                 {stats.recentOrders.length === 0 ? (
                   <p className="text-muted-foreground text-center py-8">No recent orders</p>
                 ) : (
                   stats.recentOrders.map((order) => (
                     <div key={order._id} className="flex items-center justify-between pb-4 border-b border-border last:border-0 last:pb-0">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-primary-foreground uppercase">
                                {order.customer?.firstName?.charAt(0) || 'U'}{order.customer?.lastName?.charAt(0) || 'N'}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-foreground">
                                  {order.customer?.firstName} {order.customer?.lastName}
                                </p>
                                <p className="text-xs text-muted-foreground">{order.customer?.email}</p>
                            </div>
                         </div>
                         <div className="text-right">
                           <div className="font-medium text-foreground">+${order.total?.toFixed(2)}</div>
                           <div className="text-xs text-muted-foreground">{order.status}</div>
                         </div>
                     </div>
                   ))
                 )}
             </div>
          </motion.div>
       </div>
    </div>
  );
}
