// UI: Storefront homepage Hero Banner displaying store tagline and a CTA mapping to the products page.

import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface HeroBannerProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundImageUrl?: string;
}

export function HeroBanner({ title, subtitle, ctaText, ctaLink, backgroundImageUrl }: HeroBannerProps) {
  return (
    <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-zinc-950 text-white rounded-3xl mx-auto container mt-6">
      {/* Background Image or Gradients */}
      {backgroundImageUrl ? (
        <div 
          className="absolute inset-0 bg-cover bg-center brightness-50" 
          style={{ backgroundImage: `url(${backgroundImageUrl})` }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-primary/20 to-zinc-950 opacity-90" />
      )}
      
      {/* Abstract Design Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse delay-1000" />

      <div className="relative z-10 container mx-auto px-4 md:px-6 flex flex-col items-center text-center space-y-8 animate-fade-in">
        <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur-sm">
          {title}
        </div>
        
        <h1 className="max-w-4xl text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter">
          {subtitle}
        </h1>
        
        <p className="max-w-[600px] text-zinc-300 md:text-xl leading-relaxed">
          Shop the latest collections with premium quality and unparalleled design, exclusively here.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link href={ctaLink}>
            <Button size="lg" className="rounded-full px-8 text-lg font-semibold h-14 bg-white text-zinc-950 hover:bg-zinc-200">
              {ctaText}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
