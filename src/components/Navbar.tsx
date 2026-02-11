"use client";

import Link from "next/link";
import { ShoppingCart, Menu, Search, X, Trash2, User, ShoppingBag, Heart, Plus, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useSession, signOut } from "next-auth/react";
import { useWishlist } from "@/context/WishlistContext";

export default function Navbar() {
  const router = useRouter();
  const { items: cartItems, removeItem: removeCartItem, cartTotal, isCartOpen, setIsCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { data: session } = useSession();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fetchResults = async () => {
      if (searchQuery.trim().length < 2) {
        setSearchResults([]);
        return;
      }
      setIsSearching(true);
      try {
        const res = await fetch(`/api/products/search?q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        setSearchResults(data);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsSearching(false);
      }
    };

    const timer = setTimeout(fetchResults, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
    }
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    router.push("/checkout");
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "glass py-4"
          : "bg-transparent py-6"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-3 text-2xl font-black tracking-tight group">
                <div className="relative w-10 h-10 transition-transform duration-300 group-hover:scale-110">
                   <Image src="/logo.png" alt="Online Store Logo" fill className="object-contain" />
                </div>
                <div className="flex items-baseline">
                  <span className="text-primary group-hover:text-secondary transition-colors duration-300">
                    Online Store
                  </span>
                  <span className="text-secondary group-hover:animate-bounce">.</span>
                </div>
              </Link>
            </div>

            <div className="hidden md:block">
              <div className="flex items-center space-x-8">
                {[
                  { name: "Home", href: "/" },
                  { name: "Products", href: "/products" },
                  { name: "About Us", href: "/about" },
                  { name: "Contact", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-sm font-bold uppercase tracking-wide text-chocolate-700 hover:text-primary transition-all duration-300 relative group font-display"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-3 text-black hover:text-foreground transition-all hover:scale-110 active:scale-90"
              >
                <Search className="w-5 h-5" />
              </button>

              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="p-3 text-black hover:text-foreground transition-all hover:scale-110 active:scale-90"
                >
                  <User className="w-5 h-5" />
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 20, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-64 glass shadow-premium rounded-3xl border border-white/20 py-2 overflow-hidden"
                    >
                      {session ? (
                        <div className="px-2">
                          <div className="px-4 py-4 mb-2 bg-brand-500/5 rounded-2xl">
                            <p className="text-xs font-black uppercase tracking-widest text-brand-500 mb-1">Authenticated</p>
                            <p className="text-sm font-bold text-foreground truncate">{session.user?.name}</p>
                            <p className="text-[10px] text-black truncate mt-0.5">{session.user?.email}</p>
                          </div>
                          {(session.user as any).role === 'admin' && (
                            <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-black dark:text-zinc-300 hover:bg-brand-500/10 hover:text-brand-500 dark:hover:text-brand-400 rounded-2xl transition-all">
                              Dashboard
                              <ArrowRight className="w-3.5 h-3.5 ml-auto" />
                            </Link>
                          )}
                          <Link href="/profile" className="flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-black dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-2xl transition-all">
                            Orders
                          </Link>
                          <div className="h-px bg-zinc-100 dark:bg-zinc-800 my-2 mx-2"></div>
                          <button
                            onClick={() => signOut()}
                            className="flex items-center w-full px-4 py-3 text-xs font-black uppercase tracking-widest text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-2xl transition-all"
                          >
                            Sign Out
                          </button>
                        </div>
                      ) : (
                        <div className="px-2 space-y-1">
                          <Link href="/login" className="flex items-center px-4 py-4 text-xs font-black uppercase tracking-widest text-foreground hover:bg-surface rounded-2xl transition-all">
                            Sign In
                          </Link>
                          <Link href="/register" className="flex items-center px-4 py-4 bg-brand-500 text-white text-xs font-black uppercase tracking-widest hover:bg-brand-600 rounded-2xl transition-all shadow-lg shadow-brand-500/20">
                            Create Account
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/wishlist"
                className="p-3 text-black hover:text-foreground transition-all hover:scale-110 active:scale-90 relative"
              >
                <Heart className={`w-5 h-5 ${wishlist.length > 0 ? "fill-brand-500 text-brand-500" : ""}`} />
                {wishlist.length > 0 && (
                  <span className="absolute top-3 right-3 w-2 h-2 bg-brand-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.5)]"></span>
                )}
              </Link>

              <button
                onClick={() => setIsCartOpen(true)}
                className="p-3 text-black hover:text-foreground transition-all hover:scale-110 active:scale-90 relative"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItems.length > 0 && (
                  <span className="absolute top-2.5 right-2.5 min-w-[18px] h-[18px] flex items-center justify-center bg-foreground text-background text-[9px] font-black rounded-full border-2 border-background">
                    {cartItems.length}
                  </span>
                )}
              </button>

              <div className="md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="p-3 text-black hover:text-black dark:text-zinc-400 dark:hover:text-white transition-all"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden glass border-b border-white/10 overflow-hidden"
            >
              <div className="px-6 pt-4 pb-8 space-y-2">
                {[
                  { name: "New Arrivals", href: "/#new-arrivals" },
                  { name: "Men", href: "/category/men" },
                  { name: "Women", href: "/category/women" },
                  { name: "Accessories", href: "/category/accessories" },
                  { name: "Sale", href: "/#new-arrivals" },
                ].map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center justify-between text-[11px] font-black uppercase tracking-[0.2em] text-black py-4 border-b border-border"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                    <ArrowRight className="w-4 h-4 text-black" />
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Search Overlay & Live Results */}
      <AnimatePresence>
        {isSearchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="fixed inset-0 bg-white/10 dark:bg-black/40 backdrop-blur-md z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              className="fixed top-[15vh] left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-[70]"
            >
              <div className="relative overflow-hidden rounded-[2rem] bg-white dark:bg-[#0A0A0A] shadow-2xl ring-1 ring-black/5 dark:ring-white/10">
                <div className="relative flex items-center px-6 py-6 border-b border-zinc-100 dark:border-zinc-800">
                  <Search className="w-6 h-6 text-black mr-4" />
                  <input
                    type="text"
                    placeholder="Search for products, categories..."
                    className="w-full bg-transparent border-none text-xl font-medium placeholder:text-gray-600 focus:outline-none text-black dark:text-white"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearch}
                  />
                  <button
                    onClick={() => setIsSearchOpen(false)}
                    className="p-2 -mr-2 text-black hover:text-black dark:hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="max-h-[60vh] overflow-y-auto scrollbar-hide">
                  {/* Suggestions State (Empty Query) */}
                  {!searchQuery && (
                    <div className="p-6">
                      <p className="text-[10px] font-black uppercase tracking-widest text-black mb-4">Suggested</p>
                      <div className="flex flex-wrap gap-2">
                        {["Summer Collection", "Leather Bags", "Watches", "Minimalist"].map((tag) => (
                          <button
                            key={tag}
                            onClick={() => setSearchQuery(tag)}
                            className="px-4 py-2 rounded-full bg-zinc-50 dark:bg-zinc-900 text-sm font-medium text-black dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Loading State */}
                  {isSearching && (
                    <div className="p-6 space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-4 animate-pulse">
                          <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-xl" />
                          <div className="flex-1 space-y-2">
                            <div className="h-4 w-1/3 bg-zinc-100 dark:bg-zinc-800 rounded" />
                            <div className="h-3 w-1/4 bg-zinc-100 dark:bg-zinc-800 rounded" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Results State */}
                  {searchQuery && !isSearching && searchResults.length > 0 && (
                    <div className="p-2">
                      <p className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-zinc-400">Products</p>
                      {searchResults.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => {
                            router.push(`/product/${product.id}`);
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="w-full flex items-center gap-4 p-3 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 rounded-2xl transition-all group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-1">
                            <img src={product.image} alt="" className="w-full h-full object-contain" />
                          </div>
                          <div className="text-left flex-1">
                            <p className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-brand-500 transition-colors">{product.title}</p>
                            <p className="text-[10px] text-zinc-500 uppercase tracking-wider">{product.category}</p>
                          </div>
                          <span className="text-sm font-medium text-zinc-900 dark:text-white">${product.price.toFixed(2)}</span>
                          <ArrowRight className="w-4 h-4 text-zinc-300 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* No Results */}
                  {searchQuery && !isSearching && searchResults.length === 0 && (
                    <div className="p-12 text-center">
                      <p className="text-sm text-zinc-500">No results found for "{searchQuery}"</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 z-[80] backdrop-blur-xl"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 35, stiffness: 350 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-white dark:bg-[#050505] z-[90] shadow-premium-dark flex flex-col border-l border-white/5"
            >
              <div className="p-10 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-zinc-900 dark:text-white tracking-[-0.04em] uppercase">Shopping Bag</h2>
                  <p className="text-[10px] font-black text-brand-500 uppercase tracking-[0.2em] mt-2">{cartItems.length} Selections Ready</p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-4 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-all group scale-110"
                >
                  <X className="w-5 h-5 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-10 space-y-10 scrollbar-hide py-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
                    <div className="w-28 h-28 rounded-full bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center border border-zinc-100 dark:border-white/5 shadow-inner">
                      <ShoppingBag className="w-10 h-10 text-zinc-200 dark:text-zinc-800" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-zinc-400 uppercase tracking-[0.3em]">Your bag is currently empty</p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="mt-10 px-10 py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:scale-105 shadow-xl hover:shadow-brand-500/20"
                      >
                        Explore the Collection
                      </button>
                    </div>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      key={item.id}
                      className="group relative flex gap-8 items-center"
                    >
                      <div className="relative w-28 h-28 rounded-[2rem] overflow-hidden bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/20 dark:border-white/5 transition-all duration-500 group-hover:rotate-3 shadow-sm group-hover:shadow-xl">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-contain p-4 group-hover:scale-110 transition-all"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-500">{item.category}</p>
                          <button
                            onClick={() => removeCartItem(item.id)}
                            className="text-zinc-300 hover:text-red-500 p-1.5 transition-all hover:bg-red-50 dark:hover:bg-red-900/10 rounded-full"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-white line-clamp-1 mb-4 uppercase tracking-tight">{item.title}</h3>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-900 px-4 py-2 rounded-2xl border border-zinc-100 dark:border-white/5">
                            <span className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">Qty</span>
                            <span className="text-xs font-black text-zinc-900 dark:text-white">{item.quantity}</span>
                          </div>
                          <p className="text-base font-black text-zinc-900 dark:text-white tracking-tighter">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="p-10 bg-zinc-50 dark:bg-[#080808] border-t border-white/5 space-y-8 rounded-t-[3rem] shadow-premium-dark">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">Total Selection</span>
                      <span className="text-2xl font-black text-zinc-900 dark:text-white tracking-[-0.04em]">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-green-500 bg-green-500/5 px-4 py-3 rounded-2xl">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Complimentary Express Shipping Incorporated</span>
                    </div>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full py-6 bg-brand-500 text-white rounded-full font-black text-xs uppercase tracking-[0.3em] shadow-xl shadow-brand-500/30 hover:bg-brand-600 hover:shadow-brand-500/50 transition-all active:scale-[0.98] flex items-center justify-center gap-3 group"
                  >
                    Complete Transaction
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </>
  );
}
