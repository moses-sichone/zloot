export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">About GameCardsPro</h1>
          
          <div className="prose prose-invert max-w-none space-y-6">
            <p className="text-lg text-muted-foreground">
              GameCardsPro is your trusted digital marketplace for gaming gift cards, digital codes, 
              and gaming subscriptions. We&apos;re committed to providing the best prices, instant delivery, 
              and exceptional customer service to gamers worldwide.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Our Mission</h2>
            <p className="text-muted-foreground">
              We believe that everyone should have access to affordable gaming content. Our mission is 
              to make digital gaming products accessible to players around the world, offering competitive 
              prices and instant delivery on all purchases. Whether you&apos;re looking for PlayStation gift 
              cards, Xbox credit, Steam wallet codes, or Nintendo eShop cards, we&apos;ve got you covered.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Why Choose Us?</h2>
            <div className="grid sm:grid-cols-2 gap-4 not-prose">
              <div className="p-4 rounded-lg bg-muted/50 border">
                <h3 className="font-semibold mb-2">⚡ Instant Delivery</h3>
                <p className="text-sm text-muted-foreground">
                  All digital codes are delivered instantly to your email. No waiting, no hassle.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50 border">
                <h3 className="font-semibold mb-2">💰 Best Prices</h3>
                <p className="text-sm text-muted-foreground">
                  We work hard to offer the most competitive prices in the market.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50 border">
                <h3 className="font-semibold mb-2">🔒 Secure Payments</h3>
                <p className="text-sm text-muted-foreground">
                  Bank-grade encryption protects all your transactions and personal data.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50 border">
                <h3 className="font-semibold mb-2">💬 24/7 Support</h3>
                <p className="text-sm text-muted-foreground">
                  Our dedicated support team is always ready to help you with any questions.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold mt-8 mb-4">Our Products</h2>
            <p className="text-muted-foreground">
              We offer a wide range of digital gaming products including:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>PlayStation Store Gift Cards (US, EU, UK, and more regions)</li>
              <li>Xbox Gift Cards and Game Pass subscriptions</li>
              <li>Steam Wallet Codes (Global and regional)</li>
              <li>Nintendo eShop Cards</li>
              <li>Google Play Gift Cards</li>
              <li>Apple App Store & iTunes Gift Cards</li>
              <li>In-game currency and credits (Fortnite V-Bucks, Roblox, etc.)</li>
              <li>Gaming subscriptions (PlayStation Plus, Xbox Game Pass, Nintendo Online)</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Our Guarantee</h2>
            <p className="text-muted-foreground">
              Every code we sell is 100% authentic and guaranteed to work. If you experience any 
              issues with your purchase, our support team is here to help. We stand behind every 
              product we sell with our satisfaction guarantee.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Contact Us</h2>
            <p className="text-muted-foreground">
              Have questions or feedback? We&apos;d love to hear from you! Visit our{' '}
              <a href="/contact" className="text-emerald-500 hover:underline">Contact page</a> to 
              get in touch with our team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
