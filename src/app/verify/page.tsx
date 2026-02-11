"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Loader2, CheckCircle, XCircle, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function VerifyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState("");
  
  // Resend Logic
  const [resendCooldown, setResendCooldown] = useState(0);
  const [resendAttempts, setResendAttempts] = useState(0);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setInterval(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const getNextCooldown = (attempts: number) => {
    if (attempts === 0) return 60; // 1 min
    if (attempts === 1) return 180; // 3 min
    if (attempts === 2) return 300; // 5 min
    return 600; // 10 min
  };

  const handleResend = async () => {
    if (resendCooldown > 0 || isResending) return;
    
    setIsResending(true);
    try {
        const res = await fetch("/api/resend-code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });
        
        if (res.ok) {
            const nextCooldown = getNextCooldown(resendAttempts);
            setResendCooldown(nextCooldown);
            setResendAttempts(prev => prev + 1);
            setMessage("Verification code resent!");
            setStatus('idle'); // Clear any previous error
        } else {
            const data = await res.json();
            setMessage(data.message || "Failed to resend code");
            setStatus('error');
        }
    } catch (error) {
        setMessage("Failed to resend code");
        setStatus('error');
    } finally {
        setIsResending(false);
    }
  };

  useEffect(() => {
    if (!email) {
      router.push("/login");
    }
  }, [email, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setMessage(data.message);
        setTimeout(() => {
          router.push("/login");
        }, 3000);
      } else {
        setStatus('error');
        setMessage(data.message);
      }
    } catch (error) {
      setStatus('error');
      setMessage("Something went wrong. Please try again.");
    }
  };

  if (!email) return null;

  return (
    <div className="max-w-md w-full bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-xl text-center">
      {status === 'success' ? (
        <div className="space-y-6">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Email Verified!</h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Your email has been successfully verified. Redirecting to login...
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto">
            <Mail className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Verify your email</h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm">
              We've sent a verification code to <span className="font-medium text-zinc-900 dark:text-white">{email}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter 6-digit code"
                className="w-full px-4 py-3 text-center text-2xl tracking-widest font-bold rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                maxLength={6}
                required
              />
            </div>

            {status === 'error' && (
              <div className="flex items-center justify-center gap-2 text-red-600 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                <XCircle className="w-4 h-4" />
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading' || code.length !== 6}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {status === 'loading' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Verify Email"
              )}
            </button>
          </form>

          <div className="text-sm text-zinc-500">
            Didn't receive the code?{" "}
            <button 
                onClick={handleResend}
                disabled={resendCooldown > 0 || isResending}
                className="text-indigo-600 hover:text-indigo-500 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isResending ? "Sending..." : resendCooldown > 0 ? `Resend in ${Math.floor(resendCooldown / 60)}:${(resendCooldown % 60).toString().padStart(2, '0')}` : "Resend"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 pt-20">
        <Suspense fallback={<Loader2 className="w-8 h-8 animate-spin text-indigo-600" />}>
          <VerifyContent />
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}
