import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)} aria-label="Sunbridge Consulting Home">
      <div className="flex-shrink-0 relative w-[160px] h-[40px] md:w-[320px] md:h-[80px]">
        <Image
          src="/logo.png"
          alt="Sunbridge Consulting Logo"
          fill
          className="object-contain brightness-[1.1] contrast-[1.1]"
          priority
        />
      </div>
    </Link>
  );
}
