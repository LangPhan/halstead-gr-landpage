'use client';

import Image from 'next/image';
import { Building2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#ECEAE4] via-[#E4E0D8] to-[#D8D3C8] p-6 text-center text-[#5C5852]',
          className
        )}
      >
        <Building2 className="size-7 text-[#1B436E]/70" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-serif text-sm font-medium text-[#141413]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn('object-cover', className)}
    />
  );
}
