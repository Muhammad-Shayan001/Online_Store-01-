"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2, ShieldAlert } from "lucide-react";

interface AdminGuardProps {
  children: React.ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Add a small delay to prevent flash
    const timer = setTimeout(() => {
      setIsChecking(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (status === "loading" || isChecking) return;
    
    // For development: Allow access if no session (comment out for production)
    // if (!session) {
    //   router.push("/login?callbackUrl=/admin");
    //   return;
    // }
    
    // Check if user has admin role
    if (session && (session.user as { role?: string })?.role !== "admin") {
      router.push("/");
    }
  }, [session, status, router, isChecking]);

  // Show loading while checking
  if (status === "loading" || isChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-brand-500" />
          <p className="text-zinc-400 font-medium">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  // For development: Allow access even without session
  // In production, uncomment the check below:
  /*
  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-4 text-center p-8">
          <ShieldAlert className="h-16 w-16 text-red-500" />
          <h1 className="text-2xl font-bold text-white">Authentication Required</h1>
          <p className="text-zinc-400">Please log in to access this page.</p>
          <button
            onClick={() => router.push("/login")}
            className="mt-4 px-6 py-3 bg-brand-500 text-white rounded-xl font-semibold hover:bg-brand-600 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }
  */

  // Check if user is admin (only if logged in)
  if (session && (session.user as { role?: string })?.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-4 text-center p-8">
          <ShieldAlert className="h-16 w-16 text-red-500" />
          <h1 className="text-2xl font-bold text-white">Access Denied</h1>
          <p className="text-zinc-400">You don&apos;t have permission to access the admin area.</p>
          <button
            onClick={() => router.push("/")}
            className="mt-4 px-6 py-3 bg-brand-500 text-white rounded-xl font-semibold hover:bg-brand-600 transition-colors"
          >
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
