import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-brand-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
            <h1 className="text-5xl font-black text-chocolate-900 mb-6">Our Sweet Story</h1>
            <div className="w-24 h-1 bg-brand-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl mb-12 border border-chocolate-50">
            <p className="text-xl text-chocolate-600 leading-relaxed mb-8 font-medium">
            Welcome to <span className="text-brand-600 font-bold">Online Store</span>, where passion for baking meets premium quality. Founded by a team of confectionery enthusiasts, we believe that every cake, cookie, and cupcake deserves the perfect finish.
            </p>
            <p className="text-lg text-chocolate-500 mb-8 leading-relaxed">
            Our journey began in a small home kitchen, frustrated by the lack of high-quality, vibrant, and delicious toppings available to home bakers. We set out to source the finest chocolate chips, the most colorful bunties, and the most whimsical sprinkles from around the world.
            </p>
            <p className="text-lg text-chocolate-500 leading-relaxed">
            Today, we are proud to supply bakeries and home kitchens alike with ingredients that not only look spectacular but taste divine. From our rich, melt-in-your-mouth chocolate drops to our crunch-perfect sprinkles, every product is tested in our own ovens before it reaches yours.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-chocolate-50 text-center">
                <h3 className="text-xl font-bold text-chocolate-900 mb-3">Premium Quality</h3>
                <p className="text-chocolate-400">We source only the finest cocoa and ingredients for superior taste.</p>
            </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-chocolate-50 text-center">
                <h3 className="text-xl font-bold text-chocolate-900 mb-3">Baking Passion</h3>
                <p className="text-chocolate-400">We don't just sell toppings; we celebrate the art of baking.</p>
            </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-chocolate-50 text-center">
                <h3 className="text-xl font-bold text-chocolate-900 mb-3">Community</h3>
                <p className="text-chocolate-400">Join thousands of happy bakers creating magic every day.</p>
            </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
