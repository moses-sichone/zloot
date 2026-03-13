export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
          
          <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
            <p className="text-sm">
              Last updated: January 2024
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using GameCardsPro (&quot;the Service&quot;), you accept and agree to be bound 
              by the terms and provisions of this agreement. If you do not agree to these terms, please 
              do not use the Service.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Description of Service</h2>
            <p>
              GameCardsPro is a digital marketplace that provides gift cards, digital codes, and gaming 
              subscriptions. We act as an authorized reseller of digital products from various publishers 
              and platforms including but not limited to Sony, Microsoft, Valve, Nintendo, Google, and Apple.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. User Accounts</h2>
            <p>
              You may be required to create an account to access certain features of the Service. You are 
              responsible for maintaining the confidentiality of your account information and for all 
              activities that occur under your account. You agree to notify us immediately of any unauthorized 
              use of your account.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Purchases and Payments</h2>
            <p>
              All purchases made through GameCardsPro are final. Digital codes and gift cards are delivered 
              instantly upon successful payment. We accept various payment methods including credit cards, 
              PayPal, and cryptocurrency.
            </p>
            <p>
              Prices are subject to change without notice. We reserve the right to refuse or cancel any 
              order for any reason, including but not limited to product availability, errors in pricing, 
              or suspected fraud.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">5. Product Delivery</h2>
            <p>
              All digital products are delivered electronically via email to the address provided during 
              checkout. Delivery is typically instant, but may take up to 24 hours in some cases. It is 
              your responsibility to provide a valid email address and to check your spam folder if you 
              do not receive your code.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">6. Product Usage</h2>
            <p>
              Gift cards and digital codes are subject to the terms and conditions of their respective 
              platforms. We are not responsible for any restrictions or limitations imposed by the platform 
              or publisher, including regional restrictions, expiration dates, or usage limitations.
            </p>
            <p>
              You agree to use purchased products only for their intended purpose and in accordance with 
              all applicable laws and platform terms of service.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">7. Refund Policy</h2>
            <p>
              Due to the digital nature of our products, all sales are final and non-refundable once the 
              code has been delivered and/or revealed. If you experience any issues with your purchase, 
              please contact our support team for assistance.
            </p>
            <p>
              Exceptions may be made on a case-by-case basis for products that are proven to be invalid 
              or defective. In such cases, we will provide a replacement code or full refund at our discretion.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">8. Prohibited Activities</h2>
            <p>You agree not to:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Use the Service for any illegal purpose</li>
              <li>Attempt to reverse engineer or hack any part of the Service</li>
              <li>Resell products without authorization</li>
              <li>Use stolen or fraudulent payment methods</li>
              <li>Create multiple accounts to circumvent restrictions</li>
              <li>Harass or harm other users or our staff</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">9. Intellectual Property</h2>
            <p>
              All content on GameCardsPro, including text, graphics, logos, and software, is the property 
              of GameCardsPro or its licensors and is protected by copyright and trademark laws.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">10. Limitation of Liability</h2>
            <p>
              GameCardsPro shall not be liable for any indirect, incidental, special, consequential, or 
              punitive damages resulting from your use of or inability to use the Service. Our total 
              liability shall not exceed the amount paid for the specific product in question.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">11. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective immediately 
              upon posting. Your continued use of the Service after changes constitutes acceptance of the 
              modified terms.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">12. Contact Information</h2>
            <p>
              If you have any questions about these terms, please contact us at{' '}
              <a href="mailto:legal@gamecardspro.com" className="text-emerald-500 hover:underline">
                legal@gamecardspro.com
              </a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
