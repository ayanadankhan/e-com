// UI: Interactive image gallery for product details. Main image View with clickable thumbnails.

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ProductImageGalleryProps {
  images: string[];
  altPrefix: string;
}

export function ProductImageGallery({ images, altPrefix }: ProductImageGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square w-full rounded-2xl bg-muted flex items-center justify-center border">
        <span className="text-muted-foreground">No Media Available</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border bg-muted group">
        <Image
          src={images[activeImage]}
          alt={`${altPrefix} - Image ${activeImage + 1}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-4">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-lg border-2 bg-muted transition-all",
                activeImage === index ? "border-primary ring-2 ring-primary ring-offset-2" : "border-transparent hover:border-primary/50"
              )}
            >
              <Image
                src={image}
                alt={`${altPrefix} thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
