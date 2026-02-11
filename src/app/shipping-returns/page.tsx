export default function ShippingReturnsPage() {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 min-h-screen">
        <h1 className="text-4xl font-black mb-8">Shipping & Returns</h1>
        
        <div className="space-y-12">
            <section>
                <h2 className="text-2xl font-bold mb-4">Shipping Policy</h2>
                <div className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4 text-zinc-600 dark:text-zinc-300">
                    <p><strong>Standard Shipping:</strong> 3-5 business days. Free on orders over $100.</p>
                    <p><strong>Express Shipping:</strong> 1-2 business days. Flat rate of $15.</p>
                    <p><strong>International Shipping:</strong> 7-14 business days. Rates vary by location.</p>
                    <p>All orders are processed within 24 hours.</p>
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-4">Return Policy</h2>
                <div className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-4 text-zinc-600 dark:text-zinc-300">
                    <p>We want you to love your purchase. If you are not completely satisfied, you may return items within 30 days of delivery.</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Items must be unworn, unwashed, and in original condition with tags attached.</li>
                        <li>Final sale items cannot be returned.</li>
                        <li>Return shipping is free for store credit; a $5 fee applies for refunds to original payment method.</li>
                    </ul>
                    <p className="pt-4">To initiate a return, verify your email in our returns portal.</p>
                </div>
            </section>
        </div>
      </div>
    );
  }
  