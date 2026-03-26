// UI: Footer for the storefront containing links, social icons, newsletter signup, and copyright.

'use client';

import Link from 'next/link';
import { useTenant } from '@/hooks/useTenant';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Twitter, Instagram, Store } from 'lucide-react';

export function StorefrontFooter({ storeName }: { storeName?: string }) {
  const { slug } = useTenant();

  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Store className="h-6 w-6 text-primary" />
              <h3 className="font-bold text-lg mb-2">{storeName}</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Your one-stop destination for everything amazing. We provide the best products at the best prices.
            </p>
            <div className="flex items-center gap-4 mt-4 text-muted-foreground">
              <Link href="#" className="hover:text-foreground"><Facebook size={20} /></Link>
              <Link href="#" className="hover:text-foreground"><Twitter size={20} /></Link>
              <Link href="#" className="hover:text-foreground"><Instagram size={20} /></Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href={`/store/${slug}/products`} className="hover:text-foreground">All Products</Link></li>
              <li><Link href={`/store/${slug}/products?category=new`} className="hover:text-foreground">New Arrivals</Link></li>
              <li><Link href={`/store/${slug}/products?category=sale`} className="hover:text-foreground">Sale</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href={`/store/${slug}/faq`} className="hover:text-foreground">FAQ</Link></li>
              <li><Link href={`/store/${slug}/shipping`} className="hover:text-foreground">Shipping Returns</Link></li>
              <li><Link href={`/store/${slug}/contact`} className="hover:text-foreground">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <div className="flex gap-2">
              <Input type="email" placeholder="Enter your email" />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
        
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Salemore. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href={`/store/${slug}/terms`} className="hover:text-foreground">Terms</Link>
            <Link href={`/store/${slug}/privacy`} className="hover:text-foreground">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
