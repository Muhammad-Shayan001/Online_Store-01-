"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Save, ArrowLeft, Layers, DollarSign, Package, Image as ImageIcon, Truck, Share2, Tag, Sparkles, List, Trash2, Plus } from "lucide-react";
import Link from "next/link";

const tabs = [
  { id: "basic", label: "Basic Info", icon: Layers },
  { id: "pricing", label: "Pricing", icon: DollarSign },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "variants", label: "Variants", icon: List },
  { id: "attributes", label: "Attributes", icon: Tag },
  { id: "media", label: "Media", icon: ImageIcon },
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "seo", label: "SEO", icon: Share2 },
  { id: "advanced", label: "Advanced", icon: Sparkles },
];

export default function AddProductPage() {
  const [activeTab, setActiveTab] = useState("basic");

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Link href="/admin/products" className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                <ArrowLeft className="w-5 h-5 text-zinc-400" />
            </Link>
            <div>
                <h2 className="text-3xl font-black tracking-tight text-white">Add Product</h2>
                <p className="text-zinc-400">Create a new product listing.</p>
            </div>
        </div>
        <div className="flex gap-3">
             <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold transition-colors">
                Save Draft
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black rounded-xl font-bold transition-colors">
                <Save className="w-5 h-5" />
                Publish Product
            </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto pb-2 gap-2 border-b border-white/5 scrollbar-hide">
        {tabs.map((tab) => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-t-xl font-medium transition-colors relative whitespace-nowrap ${
                    activeTab === tab.id ? "text-white bg-white/5" : "text-zinc-500 hover:text-zinc-300"
                }`}
            >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {activeTab === tab.id && (
                    <motion.div 
                        layoutId="activeTabBorder"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500"
                    />
                )}
            </button>
        ))}
      </div>

      {/* Form Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="wait">
                {activeTab === "basic" && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">General Information</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Product Name</label>
                                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="e.g. Premium Leather Jacket" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                     <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Slug</label>
                                        <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="premium-leather-jacket" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-1">Brand</label>
                                        <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="Brand Name" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Description</label>
                                    <textarea className="w-full h-32 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none resize-none" placeholder="Product description..." />
                                </div>
                            </div>
                        </section>

                         <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">Categorization</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Category</label>
                                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none">
                                        <option>Select Category</option>
                                        <option>Fashion</option>
                                        <option>Electronics</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Sub-Category</label>
                                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none">
                                        <option>Select Sub-Category</option>
                                        <option>Shirts</option>
                                        <option>Shoes</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Product Type</label>
                                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none">
                                        <option>Physical</option>
                                        <option>Digital</option>
                                        <option>Service</option>
                                    </select>
                                </div>
                            </div>
                        </section>
                    </motion.div>
                )}

                {activeTab === "pricing" && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">Pricing Strategy</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Base Price ($)</label>
                                    <input type="number" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="0.00" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Sale Price ($)</label>
                                    <input type="number" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="0.00" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Tax Rate (%)</label>
                                    <input type="number" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="0" />
                                </div>
                                <div className="flex items-center gap-2 pt-6">
                                    <input type="checkbox" className="w-5 h-5 rounded bg-black/20 border-white/10 text-emerald-500 focus:ring-emerald-500" />
                                    <span className="text-zinc-300">Price includes tax</span>
                                </div>
                            </div>
                        </section>
                    </motion.div>
                )}

                {activeTab === "inventory" && (
                     <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">Inventory Management</h3>
                             <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">SKU</label>
                                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="PROD-001" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Barcode / UPC</label>
                                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Stock Quantity</label>
                                    <input type="number" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="0" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Low Stock Alert</label>
                                    <input type="number" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="5" />
                                </div>
                            </div>
                             <div className="pt-4 border-t border-white/5">
                                 <label className="flex items-center gap-3 p-3 bg-black/20 rounded-xl cursor-pointer hover:bg-black/30 transition-colors">
                                    <input type="checkbox" className="w-5 h-5 rounded border-white/10 text-emerald-500 focus:ring-emerald-500" />
                                    <div>
                                        <p className="font-medium text-white">Allow Backorders</p>
                                        <p className="text-xs text-zinc-500">Customers can purchase this item even when out of stock.</p>
                                    </div>
                                 </label>
                            </div>
                        </section>
                    </motion.div>
                )}

                {activeTab === "variants" && (
                     <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">Product Variants</h3>
                            <p className="text-zinc-400 text-sm">Create specific stock units for variations (e.g. Size, Color).</p>
                             
                            <div className="space-y-4">
                                <div className="p-4 border border-zinc-800 rounded-xl bg-black/20">
                                   <div className="flex items-center gap-4 mb-4">
                                        <div className="flex-1">
                                            <label className="block text-xs font-bold text-zinc-400 mb-1 uppercase">Option Name</label>
                                            <input type="text" defaultValue="Color" className="w-full bg-surface border border-white/5 rounded-lg px-3 py-2 text-white text-sm focus:border-emerald-500/50 outline-none" />
                                        </div>
                                         <div className="flex-[2]">
                                            <label className="block text-xs font-bold text-zinc-400 mb-1 uppercase">Option Values</label>
                                            <input type="text" placeholder="Red, Blue, Green (press enter)" className="w-full bg-surface border border-white/5 rounded-lg px-3 py-2 text-white text-sm focus:border-emerald-500/50 outline-none" />
                                        </div>
                                         <button className="mt-5 p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20">
                                            <Trash2 className="w-4 h-4" />
                                         </button>
                                   </div>
                                    <div className="flex gap-2">
                                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-md text-xs font-medium border border-emerald-500/20">Red</span>
                                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-md text-xs font-medium border border-emerald-500/20">Blue</span>
                                    </div>
                                </div>
                                
                                <button className="w-full py-3 border border-dashed border-zinc-700 rounded-xl text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors flex items-center justify-center gap-2">
                                    <Plus className="w-4 h-4" />
                                    Add Another Option
                                </button>
                            </div>
                        </section>
                    </motion.div>
                )}

                {activeTab === "attributes" && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">Technical Specifications</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Material</label>
                                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="e.g. 100% Cotton" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Country of Origin</label>
                                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="e.g. Italy" />
                                </div>
                                <div className="col-span-2">
                                     <label className="block text-sm font-medium text-zinc-400 mb-1">Warranty Info</label>
                                     <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="e.g. 2 Year Manufacturer Warranty" />
                                </div>
                            </div>
                        </section>
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">Key Features</h3>
                             <div className="space-y-2">
                                 {[1, 2, 3].map((i) => (
                                     <div key={i} className="flex gap-2">
                                        <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder={`Feature ${i}`} />
                                     </div>
                                 ))}
                                 <button className="text-sm text-emerald-500 font-medium hover:text-emerald-400 flex items-center gap-1">
                                    <Plus className="w-4 h-4" /> Add Feature
                                 </button>
                             </div>
                        </section>
                    </motion.div>
                )}

                {activeTab === "media" && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                             <h3 className="text-xl font-bold text-white">Media Gallery</h3>
                             <div className="border-2 border-dashed border-white/10 rounded-2xl p-10 flex flex-col items-center justify-center text-zinc-500 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-colors cursor-pointer group">
                                <div className="p-4 bg-white/5 rounded-full mb-4 group-hover:scale-110 transition-transform">
                                    <ImageIcon className="w-8 h-8 text-zinc-400 group-hover:text-emerald-500" />
                                </div>
                                <p className="font-medium text-white">Click to upload or drag and drop</p>
                                <p className="text-sm">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                             </div>
                             <div className="space-y-4 pt-4">
                                <div>
                                     <label className="block text-sm font-medium text-zinc-400 mb-1">Video URL (Optional)</label>
                                     <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="https://youtube.com/..." />
                                </div>
                             </div>
                        </section>
                    </motion.div>
                )}

                 {activeTab === "shipping" && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">Shipping Configuration</h3>
                             <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Weight (kg)</label>
                                    <input type="number" step="0.01" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="0.0" />
                                </div>
                                 <div className="grid grid-cols-3 gap-2">
                                     <div className="col-span-3"><label className="block text-sm font-medium text-zinc-400 mb-1">Dimensions (cm)</label></div>
                                    <input type="number" placeholder="L" className="bg-black/20 border border-white/10 rounded-xl px-3 py-3 text-white focus:border-emerald-500/50 outline-none" />
                                    <input type="number" placeholder="W" className="bg-black/20 border border-white/10 rounded-xl px-3 py-3 text-white focus:border-emerald-500/50 outline-none" />
                                    <input type="number" placeholder="H" className="bg-black/20 border border-white/10 rounded-xl px-3 py-3 text-white focus:border-emerald-500/50 outline-none" />
                                </div>
                            </div>
                            <div className="pt-4 space-y-3 border-t border-white/5">
                                 <label className="flex items-center gap-3 overflow-hidden">
                                    <input type="checkbox" className="w-5 h-5 rounded bg-black/20 border-white/10 text-emerald-500 focus:ring-emerald-500" />
                                    <span className="text-white">This is a physical product</span>
                                 </label>
                                 <label className="flex items-center gap-3">
                                    <input type="checkbox" className="w-5 h-5 rounded bg-black/20 border-white/10 text-emerald-500 focus:ring-emerald-500" />
                                    <span className="text-white">Free Shipping</span>
                                 </label>
                            </div>
                        </section>
                    </motion.div>
                )}

                 {activeTab === "seo" && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">Search Engine Optimization</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Meta Title</label>
                                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Meta Keywords</label>
                                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="comma, separated, keywords" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Meta Description</label>
                                    <textarea className="w-full h-24 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none resize-none" placeholder="" />
                                </div>
                            </div>
                        </section>
                    </motion.div>
                )}

                {activeTab === "advanced" && (
                     <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-accent" />
                                AI & Intelligence
                            </h3>
                            <div className="space-y-4">
                                 <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/5">
                                    <div>
                                        <p className="font-medium text-white">AI Recommendation Score</p>
                                        <p className="text-xs text-zinc-500">Auto-calculate product affinity for users.</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-24 bg-zinc-700 rounded-full overflow-hidden">
                                            <div className="h-full w-[70%] bg-emerald-500" />
                                        </div>
                                        <span className="text-sm font-mono text-emerald-400">8.5/10</span>
                                    </div>
                                 </div>
                                  <label className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/5 cursor-pointer">
                                    <div>
                                        <p className="font-medium text-white">Include in &quot;Smart Suggestions&quot;</p>
                                        <p className="text-xs text-zinc-500">Allow AI to promote this product in cart upsells.</p>
                                    </div>
                                    <input type="checkbox" className="w-5 h-5 rounded border-white/10 text-emerald-500 focus:ring-emerald-500" defaultChecked />
                                 </label>
                            </div>
                        </section>

                        <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                            <h3 className="text-xl font-bold text-white">Subscription & Access</h3>
                             <label className="flex items-center gap-3 p-3 bg-black/20 rounded-xl cursor-pointer hover:bg-black/30 transition-colors mb-4">
                                <input type="checkbox" className="w-5 h-5 rounded border-white/10 text-emerald-500 focus:ring-emerald-500" />
                                <div>
                                    <p className="font-medium text-white">Enable Subscription</p>
                                    <p className="text-xs text-zinc-500">Allow customers to subscribe to this product.</p>
                                </div>
                             </label>
                             <div className="grid grid-cols-2 gap-4 opacity-50 pointer-events-none">
                                 <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Frequency</label>
                                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white outline-none">
                                        <option>Monthly</option>
                                        <option>Weekly</option>
                                    </select>
                                </div>
                                 <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-1">Discount (%)</label>
                                    <input type="number" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white outline-none" placeholder="10" />
                                </div>
                             </div>
                        </section>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
            <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                <h3 className="text-lg font-bold text-white">Status</h3>
                <div className="space-y-4">
                    <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none">
                        <option>Draft</option>
                        <option>Active</option>
                        <option>Archived</option>
                    </select>
                     <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-1">Publish Date</label>
                        <input type="date" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" />
                    </div>
                </div>
            </section>

             <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                <h3 className="text-lg font-bold text-white">Organization</h3>
                 <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-1">Tags</label>
                        <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" placeholder="Add tags..." />
                    </div>
                 </div>
            </section>

             <section className="p-6 bg-surface border border-border rounded-2xl space-y-4">
                <h3 className="text-lg font-bold text-white">Settings</h3>
                 <div className="space-y-3">
                     <label className="flex items-center justify-between p-3 bg-black/20 rounded-xl hover:bg-black/30 transition-colors cursor-pointer">
                        <span className="text-sm font-medium text-zinc-300">Reviews Enabled</span>
                        <input type="checkbox" className="w-4 h-4 rounded border-white/10 text-emerald-500 focus:ring-emerald-500" defaultChecked />
                     </label>
                     <label className="flex items-center justify-between p-3 bg-black/20 rounded-xl hover:bg-black/30 transition-colors cursor-pointer">
                        <span className="text-sm font-medium text-zinc-300">Featured Product</span>
                        <input type="checkbox" className="w-4 h-4 rounded border-white/10 text-emerald-500 focus:ring-emerald-500" />
                     </label>
                 </div>
            </section>
        </div>
      </div>
    </div>
  );
}
