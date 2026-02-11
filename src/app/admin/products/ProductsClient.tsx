"use client";

import { motion } from "framer-motion";
import { Plus, Search, Filter, Package, Edit, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteProduct } from "@/lib/actions";
import { IProduct } from "@/models/Product";
import Image from "next/image";

interface ProductsClientProps {
  products: IProduct[];
  search?: string;
}

export default function ProductsClient({ products: initialProducts, search }: ProductsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [searchValue, setSearchValue] = useState(search || "");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (searchValue) {
      params.set("search", searchValue);
    } else {
      params.delete("search");
    }
    params.set("page", "1"); // Reset to page 1 on search
    startTransition(() => {
      router.push(`/admin/products?${params.toString()}`);
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      const res = await deleteProduct(id);
      if (res.success) {
        router.refresh();
      } else {
        alert(res.message);
      }
    }
  };

  const getStatusColor = (stock: number) => {
    if (stock > 10) return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    if (stock > 0) return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    return "bg-red-500/10 text-red-500 border-red-500/20";
  };

  const getStatusText = (stock: number) => {
    if (stock > 10) return "In Stock";
    if (stock > 0) return "Low Stock";
    return "Out of Stock";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-3xl font-black tracking-tight text-foreground mb-2">Products</h2>
           <p className="text-muted-foreground">Manage your product inventory.</p>
        </div>
        <Link href="/admin/products/new">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            <Plus className="w-5 h-5" />
            Add Product
          </motion.button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <form onSubmit={handleSearch} className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isPending ? "text-primary animate-pulse" : "text-muted-foreground"}`} />
          <input 
            type="text" 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search products..." 
            className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
          />
        </form>
        <button className="flex items-center gap-2 px-4 py-3 bg-card border border-border rounded-xl text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
          <Filter className="w-5 h-5" />
          <span>Filters</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg shadow-black/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-primary/5 border-b border-border">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Product</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Stocks</th>
                <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="text-right py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {initialProducts.length === 0 ? (
                <tr>
                   <td colSpan={6} className="py-8 text-center text-muted-foreground">No products found.</td>
                </tr>
              ) : (
                initialProducts.map((product, i) => (
                  <motion.tr 
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-white/5 transition-colors group"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-card rounded-lg flex items-center justify-center shrink-0 overflow-hidden relative border border-border">
                           {product.image ? (
                              <Image src={product.image} alt={product.title} fill className="object-cover" />
                           ) : (
                              <Package className="w-5 h-5 text-muted-foreground" />
                           )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{product.title}</p>
                          <p className="text-xs text-muted-foreground">ID: #{product.id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground capitalize">{product.category}</td>
                    <td className="py-4 px-6 font-medium text-foreground">${product.price.toFixed(2)}</td>
                    <td className="py-4 px-6 text-muted-foreground">{product.stock} units</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(product.stock)}`}>
                        {getStatusText(product.stock)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link href={`/admin/products/${product.id}/edit`}>
                            <button className="p-2 hover:bg-card rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                            <Edit className="w-4 h-4" />
                            </button>
                        </Link>
                        <button 
                            onClick={() => handleDelete(product.id)}
                            className="p-2 hover:bg-red-500/10 rounded-lg text-muted-foreground hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
