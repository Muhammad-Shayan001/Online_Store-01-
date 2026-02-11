"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-brand-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
            <h1 className="text-5xl font-black text-chocolate-900 mb-6">Get in Touch</h1>
            <p className="text-chocolate-500 font-medium text-lg">Have a question about our sprinkles? Need a bulk order? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-chocolate-50">
                <h3 className="text-2xl font-bold text-chocolate-900 mb-6">Send us a Message</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-chocolate-700">First Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-chocolate-100 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-all bg-brand-50/30" placeholder="Baker" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-chocolate-700">Last Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-chocolate-100 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-all bg-brand-50/30" placeholder="Smith" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-chocolate-700">Email Address</label>
                        <input type="email" className="w-full px-4 py-3 rounded-xl border border-chocolate-100 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-all bg-brand-50/30" placeholder="hello@bakery.com" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-chocolate-700">Subject</label>
                         <select className="w-full px-4 py-3 rounded-xl border border-chocolate-100 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-all bg-brand-50/30 text-chocolate-600">
                             <option>General Inquiry</option>
                             <option>Order Support</option>
                             <option>Wholesale / Bulk</option>
                             <option>Seller Application</option>
                         </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-chocolate-700">Message</label>
                        <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-chocolate-100 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-all bg-brand-50/30" placeholder="Tell us what you're baking..."></textarea>
                    </div>
                    <button className="w-full py-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest shadow-lg hover:bg-brand-600 hover:shadow-xl transition-all flex items-center justify-center gap-2">
                        Send Message <Send className="w-4 h-4" />
                    </button>
                </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
                <div className="bg-white p-8 rounded-3xl shadow-md border border-chocolate-50 flex items-start gap-6">
                    <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-brand-600" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-chocolate-900 mb-2">Email Us</h4>
                        <p className="text-chocolate-500 mb-1">Our support team loves to help.</p>
                        <a href="mailto:support@onlinestore.com" className="text-brand-600 font-bold hover:underline">support@onlinestore.com</a>
                    </div>
                </div>
                 <div className="bg-white p-8 rounded-3xl shadow-md border border-chocolate-50 flex items-start gap-6">
                    <div className="w-12 h-12 bg-accent-blue/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-chocolate-900 mb-2">Call Us</h4>
                        <p className="text-chocolate-500 mb-1">Mon-Fri from 9am to 6pm.</p>
                        <a href="tel:+1234567890" className="text-brand-600 font-bold hover:underline">+1 (555) 123-4567</a>
                    </div>
                </div>
                 <div className="bg-white p-8 rounded-3xl shadow-md border border-chocolate-50 flex items-start gap-6">
                    <div className="w-12 h-12 bg-chocolate-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-chocolate-700" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-chocolate-900 mb-2">Visit Our Kitchen</h4>
                        <p className="text-chocolate-500">123 Baker Street<br/>Sweet Town, ST 12345</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
  