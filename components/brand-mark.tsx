import Image from 'next/image';
import halsteadMark from '@/public/images/halstead-mark.png';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'size-7', px: 28 },
  md: { box: 'size-8', px: 32 },
  lg: { box: 'size-9', px: 36 },
};

export function BrandMark({ size = 'sm', className = '' }: BrandMarkProps) {
  const { box, px } = SIZE_MAP[size];

  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-[3px] bg-[#0E1012] ring-1 ring-[#C69763]/35 ${box} ${className}`}
    >
      <Image
        src={halsteadMark}
        alt=""
        width={px}
        height={px}
        priority
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />
    </span>
  );
}
