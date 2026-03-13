import Link from 'next/link';
import { Gamepad2, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  products: [
    { name: 'PlayStation Cards', href: '/store?platform=playstation' },
    { name: 'Xbox Gift Cards', href: '/store?platform=xbox' },
    { name: 'Steam Wallet', href: '/store?platform=steam' },
    { name: 'Nintendo eShop', href: '/store?platform=nintendo' },
    { name: 'Google Play', href: '/store?platform=google-play' },
    { name: 'App Store', href: '/store?platform=app-store' },
  ],
  support: [
    { name: 'Help Center', href: '/help' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'FAQs', href: '/faq' },
    { name: 'Order Status', href: '/order-tracking' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
    { name: 'Blog', href: '/blog' },
  ],
  legal: [
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Refund Policy', href: '/refund-policy' },
    { name: 'Cookie Policy', href: '/cookie-policy' },
  ],
};

const paymentMethods = [
  'Visa',
  'Mastercard',
  'PayPal',
  'Apple Pay',
  'Google Pay',
  'Crypto',
];

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <Gamepad2 className="h-8 w-8 text-emerald-500" />
              <span>GameCards<span className="text-emerald-500">Pro</span></span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted digital marketplace for gaming gift cards and digital products. 
              Instant delivery, competitive prices, and 24/7 support.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:support@gamecardspro.com" className="hover:text-emerald-500 transition-colors">
                  support@gamecardspro.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Global Coverage</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-emerald-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-emerald-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-emerald-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-emerald-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-medium mb-2">Payment Methods</h4>
              <div className="flex flex-wrap gap-2">
                {paymentMethods.map((method) => (
                  <span
                    key={method}
                    className="px-3 py-1 bg-muted rounded-md text-xs font-medium"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-sm">
                <span className="text-emerald-500">🔒</span>
                <span className="text-muted-foreground">Secure Payments</span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-emerald-500">⚡</span>
                <span className="text-muted-foreground">Instant Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} GameCardsPro. All rights reserved. 
            Not affiliated with Sony, Microsoft, Valve, Nintendo, Google, or Apple.
          </p>
        </div>
      </div>
    </footer>
  );
}
