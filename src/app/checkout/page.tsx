"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, ChevronRight, CreditCard, MapPin, ShoppingBag, Truck, Package, ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { createOrder } from "@/lib/actions";
import { toast } from "react-hot-toast";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";

const steps = [
  { id: "shipping", title: "Shipping", icon: MapPin },
  { id: "payment", title: "Payment", icon: CreditCard },
  { id: "review", title: "Review", icon: Check },
];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const { items: cartItems, cartTotal, clearCart } = useCart();
  const { data: session } = useSession();

  const [shippingInfo, setShippingInfo] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: ""
  });

  useEffect(() => {
     if (session?.user?.email) {
        setShippingInfo(prev => ({ ...prev, email: session.user?.email || "" }));
     }
  }, [session]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  const nextStep = () => {
    if (currentStep === 0) {
      if (!shippingInfo.email || !shippingInfo.firstName || !shippingInfo.lastName || !shippingInfo.address || !shippingInfo.city || !shippingInfo.postalCode) {
        toast.error("Please provide all shipping details including valid email");
        return;
      }
      // Simple email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingInfo.email)) {
        toast.error("Please enter a valid email address");
        return;
      }
    }
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const handleCompleteOrder = async () => {
    setIsSubmitting(true);
    const orderData = {
      customer: {
        ...shippingInfo,
        // Email is now part of shippingInfo
      },
      items: cartItems.map(item => ({
        productId: item.id.toString(),
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      total: cartTotal,
      paymentMethod: 'card', // Aligned with orderSchema enum ["card", "jazzcash", "easypaisa", "cod"]
      paymentDetails: {
        method: 'VISA',
        status: 'Completed'
      }
    };

    const result = await createOrder(orderData);

    if (result.success) {
      setOrderSuccess(result.orderId ?? null);
      clearCart();
      toast.success("Order placed successfully!");
    } else {
      toast.error(result.error || "Failed to place order");
    }
    setIsSubmitting(false);
  };

  if (orderSuccess) {
    return (
      <main className="min-h-screen bg-white dark:bg-black">
        <Navbar />
        <div className="pt-40 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-zinc-50 dark:bg-zinc-900/40 rounded-[3rem] p-16 border border-zinc-100 dark:border-zinc-800"
          >
            <div className="w-24 h-24 bg-indigo-600 text-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-indigo-600/30">
              <Package className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tighter mb-4">Masterpiece Secured.</h1>
            <p className="text-zinc-500 font-medium mb-12">Order #{orderSuccess.slice(-8).toUpperCase()} has been registered. <br /> expect an update as we prepare your delivery.</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/profile" className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
                View Order Archive
              </Link>
              <Link href="/" className="px-8 py-4 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all flex items-center justify-center gap-2">
                Back to Gallery <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white dark:bg-black">
      <Navbar />

      <div className="pt-40 pb-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Stepper */}
            <div className="flex items-center justify-between mb-16 relative">
              <div className="absolute top-1/2 left-0 w-full h-px bg-zinc-100 dark:bg-zinc-900 -translate-y-1/2 -z-10" />
              {steps.map((step, i) => {
                const Icon = step.icon;
                const isActive = i <= currentStep;
                const isCurrent = i === currentStep;
                return (
                  <div key={step.id} className="flex flex-col items-center gap-4 bg-white dark:bg-black px-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${isActive
                      ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20"
                      : "bg-zinc-100 dark:bg-zinc-900 text-zinc-400"
                      }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${isActive ? "text-zinc-900 dark:text-white" : "text-zinc-400"
                      }`}>
                      {step.title}
                    </span>
                  </div>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-zinc-50/50 dark:bg-zinc-900/30 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 p-8 md:p-12"
              >
                {currentStep === 0 && (
                  <div className="space-y-8">
                    <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter">Shipping Destination</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-4">Email Address</label>
                        <input
                          type="email"
                          className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 outline-none focus:border-indigo-500 transition-all font-bold"
                          placeholder="client@example.com"
                          value={shippingInfo.email}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-4">First Name</label>
                        <input
                          type="text"
                          className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 outline-none focus:border-indigo-500 transition-all font-bold"
                          placeholder="John"
                          value={shippingInfo.firstName}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-4">Last Name</label>
                        <input
                          type="text"
                          className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 outline-none focus:border-indigo-500 transition-all font-bold"
                          placeholder="Doe"
                          value={shippingInfo.lastName}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                        />
                      </div>
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-4">Street Address</label>
                        <input
                          type="text"
                          className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 outline-none focus:border-indigo-500 transition-all font-bold"
                          placeholder="123 Luxury Ave"
                          value={shippingInfo.address}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-4">City</label>
                        <input
                          type="text"
                          className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 outline-none focus:border-indigo-500 transition-all font-bold"
                          placeholder="Luxe City"
                          value={shippingInfo.city}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-4">Postal Code</label>
                        <input
                          type="text"
                          className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 outline-none focus:border-indigo-500 transition-all font-bold"
                          placeholder="10101"
                          value={shippingInfo.postalCode}
                          onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-8">
                    <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter">Payment Securely</h2>
                    <div className="grid gap-6">
                      <div className="p-6 rounded-2xl border-2 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/10 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-8 bg-zinc-900 rounded-md flex items-center justify-center text-white font-black text-[8px] uppercase">VISA</div>
                          <div>
                            <p className="text-sm font-black text-zinc-900 dark:text-white">Credit / Debit Card</p>
                            <p className="text-[10px] font-bold text-zinc-400">Secure encrypted payment</p>
                          </div>
                        </div>
                        <div className="w-5 h-5 rounded-full border-4 border-indigo-600 bg-white" />
                      </div>
                      <div className="p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 hover:border-zinc-200 dark:hover:border-zinc-700 transition-all flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-8 bg-black rounded-md flex items-center justify-center text-white font-black text-[8px] uppercase">PAYPAL</div>
                          <p className="text-sm font-black text-zinc-400">PayPal Express</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-8 text-center py-8">
                    <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                      <Check className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter">Ready to Confirm?</h2>
                    <p className="text-zinc-500 dark:text-zinc-400 max-w-md mx-auto font-medium">Please review your selections and shipping details. Your exquisite package is almost on its way.</p>
                  </div>
                )}

                <div className="mt-12 flex justify-between">
                  {currentStep > 0 && (
                    <button onClick={prevStep} className="px-8 py-4 rounded-xl text-xs font-black uppercase tracking-widest text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all">
                      Back
                    </button>
                  )}
                  <button
                    onClick={currentStep === steps.length - 1 ? handleCompleteOrder : nextStep}
                    disabled={isSubmitting}
                    className="ml-auto px-10 py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl flex items-center gap-2 hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100"
                  >
                    {isSubmitting ? (
                      <>Processing... <Loader2 className="w-4 h-4 animate-spin" /></>
                    ) : (
                      <>
                        {currentStep === steps.length - 1 ? "Complete Order" : "Continue"}
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sidebar / Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-32 space-y-8">
              <div className="bg-zinc-50/50 dark:bg-zinc-900/30 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 p-8">
                <h3 className="text-xl font-black text-zinc-900 dark:text-white tracking-tighter mb-8">Order Summary</h3>
                <div className="space-y-6 mb-8">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                        <Image src={item.image} alt={item.title} fill className="object-contain p-2" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-black text-zinc-900 dark:text-white uppercase line-clamp-1">{item.title}</p>
                        <p className="text-[10px] font-bold text-zinc-400 mt-1 uppercase tracking-widest">Qty: {item.quantity}</p>
                        <p className="text-xs font-black text-indigo-600 mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-4 pt-8 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex justify-between text-xs font-bold text-zinc-400">
                    <span className="uppercase tracking-widest">Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-zinc-400">
                    <span className="uppercase tracking-widest">Shipping</span>
                    <span className="text-green-600 dark:text-green-400">Complimentary</span>
                  </div>
                  <div className="flex justify-between items-end pt-4">
                    <span className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest">Total</span>
                    <span className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-800 flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/20">
                  <Truck className="w-5 h-5" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.15em] text-indigo-900 dark:text-indigo-300">
                  Express insured shipping <br /> included on this order.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
