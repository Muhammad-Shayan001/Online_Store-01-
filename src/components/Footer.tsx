"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Instagram, Github, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-chocolate-100 relative text-chocolate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link href="/" className="text-3xl font-black text-primary tracking-tighter flex items-center gap-3">
              <div className="relative w-10 h-10">
                 <Image src="/logo.png" alt="Online Store Logo" fill className="object-contain" />
              </div>
              <span className="text-2xl">Online Store.</span>
            </Link>
            <p className="text-black text-sm font-medium leading-relaxed max-w-xs">
              Sweetening your life with premium baking toppings. From chocolate chips to rainbow sprinkles, we have it all.
            </p>
            <div className="flex space-x-5">
              {[
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Instagram, href: "#" },
              ].map((social, i) => (
                <a key={i} href={social.href} className="text-black hover:text-secondary-foreground transition-all transform hover:scale-110">
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-primary mb-6">Products</h4>
            <ul className="space-y-3 text-sm font-medium text-black">
              <li><Link href="/products?category=chocolate-chips" className="hover:text-secondary-foreground transition-colors">Chocolate Chips</Link></li>
              <li><Link href="/products?category=bunties" className="hover:text-secondary-foreground transition-colors">Bunties</Link></li>
              <li><Link href="/products?category=sprinkles" className="hover:text-secondary-foreground transition-colors">Sprinkles</Link></li>
              <li><Link href="/products" className="hover:text-secondary-foreground transition-colors">All Toppings</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-primary mb-6">Company</h4>
            <ul className="space-y-3 text-sm font-medium text-black">
              <li><Link href="/about" className="hover:text-secondary-foreground transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-secondary-foreground transition-colors">Start Selling</Link></li>
              <li><Link href="/contact" className="hover:text-secondary-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-primary mb-6">Support</h4>
            <ul className="space-y-3 text-sm font-medium text-black">
              <li><Link href="/contact" className="hover:text-secondary-foreground transition-colors">Help Center</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-secondary-foreground transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-secondary-foreground transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-chocolate-50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs uppercase tracking-wider font-bold text-black">
            &copy; {new Date().getFullYear()} ONLINE STORE. ALL RIGHTS RESERVED.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary hover:text-secondary-foreground transition-colors group"
          >
            Back to Top <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}

