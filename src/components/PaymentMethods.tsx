"use client";

import { useState } from "react";
import { Loader2, CreditCard, Banknote, Smartphone, Building2 } from "lucide-react";

type PaymentMethod = "card" | "jazzcash" | "easypaisa" | "cod";

interface PaymentMethodsProps {
  total: number;
  onSuccess: (details: any) => void;
}

export default function PaymentMethods({ total, onSuccess }: PaymentMethodsProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    senderName: "",
    senderAccountNumber: "",
    senderBankName: "",
    transactionId: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const mobileRegex = /^03\d{9}$/; // Matches 03XXXXXXXXX (11 digits)
    const tidRegex = /^\d{11,12}$/; // Matches 11-12 digits for TID

    if (selectedMethod === "jazzcash" || selectedMethod === "easypaisa") {
      if (!mobileRegex.test(formData.senderAccountNumber.replace(/-/g, ""))) {
        newErrors.senderAccountNumber = "Please enter a valid 11-digit mobile number (e.g., 03001234567)";
      }
      if (!tidRegex.test(formData.transactionId)) {
        newErrors.transactionId = "Transaction ID should be 11-12 digits";
      }
    }

    if (selectedMethod === "card") {
      if (formData.transactionId.length < 8) {
        newErrors.transactionId = "Please enter a valid Transaction ID";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    onSuccess({
      method: selectedMethod,
      ...formData,
      status: selectedMethod === "cod" ? "pending" : "verification_pending",
    });
    
    setIsProcessing(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => setSelectedMethod("card")}
          className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
            selectedMethod === "card"
              ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
              : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
          }`}
        >
          <Building2 className="w-6 h-6" />
          <span className="text-xs font-medium">Bank Transfer</span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedMethod("jazzcash")}
          className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
            selectedMethod === "jazzcash"
              ? "border-red-600 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
              : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
          }`}
        >
          <Smartphone className="w-6 h-6" />
          <span className="text-xs font-medium">JazzCash</span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedMethod("easypaisa")}
          className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
            selectedMethod === "easypaisa"
              ? "border-green-600 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400"
              : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
          }`}
        >
          <Smartphone className="w-6 h-6" />
          <span className="text-xs font-medium">Easypaisa</span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedMethod("cod")}
          className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
            selectedMethod === "cod"
              ? "border-orange-600 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400"
              : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
          }`}
        >
          <Banknote className="w-6 h-6" />
          <span className="text-xs font-medium">COD</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {selectedMethod === "card" && (
          <div className="space-y-4 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700">
            <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              <p className="font-medium text-zinc-900 dark:text-white mb-2">Bank Transfer Details:</p>
              <p>Bank: <span className="font-semibold">Meezan Bank</span></p>
              <p>Account Title: <span className="font-semibold">Luxe Store</span></p>
              <p>Account Number: <span className="font-semibold">0101-01010101-01</span></p>
              <p className="mt-2 text-xs">Please transfer the total amount and enter the transaction ID below.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Sender Bank Name</label>
              <input
                name="senderBankName"
                required
                value={formData.senderBankName}
                onChange={handleInputChange}
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g. HBL, UBL, Meezan"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Sender Account Title</label>
              <input
                name="senderName"
                required
                value={formData.senderName}
                onChange={handleInputChange}
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g. John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Sender Account Number</label>
              <input
                name="senderAccountNumber"
                required
                value={formData.senderAccountNumber}
                onChange={handleInputChange}
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g. 0101..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Transaction ID</label>
              <input
                name="transactionId"
                required
                value={formData.transactionId}
                onChange={handleInputChange}
                type="text"
                className={`w-full px-4 py-2 rounded-lg border bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none ${
                  errors.transactionId 
                    ? "border-red-500 focus:ring-red-500" 
                    : "border-zinc-200 dark:border-zinc-700"
                }`}
                placeholder="e.g. 123456789"
              />
              {errors.transactionId && (
                <p className="mt-1 text-xs text-red-500">{errors.transactionId}</p>
              )}
            </div>
          </div>
        )}

        {selectedMethod === "jazzcash" && (
          <div className="space-y-4 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700">
            <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              <p className="font-medium text-zinc-900 dark:text-white mb-2">JazzCash Details:</p>
              <p>Account Title: <span className="font-semibold">Luxe Store</span></p>
              <p>Mobile Number: <span className="font-semibold">0300-1234567</span></p>
              <p className="mt-2 text-xs">Please send the payment to the above number and enter the transaction ID.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Sender Mobile Number</label>
              <input
                name="senderAccountNumber"
                required
                value={formData.senderAccountNumber}
                onChange={handleInputChange}
                type="text"
                className={`w-full px-4 py-2 rounded-lg border bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none ${
                  errors.senderAccountNumber 
                    ? "border-red-500 focus:ring-red-500" 
                    : "border-zinc-200 dark:border-zinc-700"
                }`}
                placeholder="03XX-XXXXXXX"
              />
              {errors.senderAccountNumber && (
                <p className="mt-1 text-xs text-red-500">{errors.senderAccountNumber}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Transaction ID (TID)</label>
              <input
                name="transactionId"
                required
                value={formData.transactionId}
                onChange={handleInputChange}
                type="text"
                className={`w-full px-4 py-2 rounded-lg border bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none ${
                  errors.transactionId 
                    ? "border-red-500 focus:ring-red-500" 
                    : "border-zinc-200 dark:border-zinc-700"
                }`}
                placeholder="e.g. 123456789"
              />
              {errors.transactionId && (
                <p className="mt-1 text-xs text-red-500">{errors.transactionId}</p>
              )}
            </div>
          </div>
        )}

        {selectedMethod === "easypaisa" && (
          <div className="space-y-4 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700">
            <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
              <p className="font-medium text-zinc-900 dark:text-white mb-2">Easypaisa Details:</p>
              <p>Account Title: <span className="font-semibold">Luxe Store</span></p>
              <p>Mobile Number: <span className="font-semibold">0345-1234567</span></p>
              <p className="mt-2 text-xs">Please send the payment to the above number and enter the transaction ID.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Sender Mobile Number</label>
              <input
                name="senderAccountNumber"
                required
                value={formData.senderAccountNumber}
                onChange={handleInputChange}
                type="text"
                className={`w-full px-4 py-2 rounded-lg border bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none ${
                  errors.senderAccountNumber 
                    ? "border-red-500 focus:ring-red-500" 
                    : "border-zinc-200 dark:border-zinc-700"
                }`}
                placeholder="03XX-XXXXXXX"
              />
              {errors.senderAccountNumber && (
                <p className="mt-1 text-xs text-red-500">{errors.senderAccountNumber}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Transaction ID (TID)</label>
              <input
                name="transactionId"
                required
                value={formData.transactionId}
                onChange={handleInputChange}
                type="text"
                className={`w-full px-4 py-2 rounded-lg border bg-transparent focus:ring-2 focus:ring-indigo-500 outline-none ${
                  errors.transactionId 
                    ? "border-red-500 focus:ring-red-500" 
                    : "border-zinc-200 dark:border-zinc-700"
                }`}
                placeholder="e.g. 123456789"
              />
              {errors.transactionId && (
                <p className="mt-1 text-xs text-red-500">{errors.transactionId}</p>
              )}
            </div>
          </div>
        )}

        {selectedMethod === "cod" && (
          <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              You will pay <span className="font-bold text-zinc-900 dark:text-white">${total.toFixed(2)}</span> in cash when the order is delivered to your doorstep.
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            `Place Order - $${total.toFixed(2)}`
          )}
        </button>
      </form>
    </div>
  );
}
