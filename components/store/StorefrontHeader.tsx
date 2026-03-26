// UI: Top navigation bar for the storefront. Includes logo, search bar, cart icon with badge, and user account dropdown.

'use client';

import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { useTenant } from '@/hooks/useTenant';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { SearchBar } from './SearchBar';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

export function StorefrontHeader({ storeName }: { storeName?: string }) {
  const { slug } = useTenant();
  const cartItemsCount = useCart(state => state.getItemCount());

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href={`/store/${slug}`} className="text-lg font-semibold">Home</Link>
                <Link href={`/store/${slug}/products`} className="text-lg">All Products</Link>
                <Link href={`/store/${slug}/categories`} className="text-lg">Categories</Link>
              </nav>
            </SheetContent>
          </Sheet>
          
          <Link href={`/store/${slug}`} className="font-bold text-xl tracking-tight flex items-center gap-2">
            <Store className="h-6 w-6 text-primary" />
            <span className="hidden sm:inline-block truncate max-w-[150px]">{storeName}</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 ml-6 text-sm font-medium">
            <Link href={`/store/${slug}/products`} className="transition-colors hover:text-primary">
              Products
            </Link>
            <Link href={`/store/${slug}/products?category=apparel`} className="transition-colors hover:text-primary">
              Apparel
            </Link>
          </nav>
        </div>

        <div className="flex-1 max-w-md hidden md:block">
          <SearchBar />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/store/${slug}/account`}>My Account</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/store/${slug}/orders`}>Orders</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href={`/store/${slug}/cart`}>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {cartItemsCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
