import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)} aria-label="Sunbridge Consulting Home">
      <div className="flex-shrink-0">
        <svg
          width="40"
          height="40"
          viewBox="0 0 50 50"
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 md:h-10 md:w-10"
        >
          <g transform="translate(0, 2)">
            {/* S shape / sun */}
            <path d="M 30.0, 10.0 a 10,10 0 1 1 0,20" fill="hsl(var(--primary))" stroke="none" />
            <path d="M 20.0, 30.0 a 10,10 0 1 1 0,-20" fill="hsl(var(--primary))" stroke="none" />
            
            {/* White dividing line */}
            <line x1="15" y1="35" x2="35" y2="5" stroke="hsl(var(--background))" strokeWidth="3" />

            {/* Sun rays */}
            <path d="M 30 10 L 32 6" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 35 15 L 39 13" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 25 10 L 28 6" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 20 15 L 16 13" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
      <div className="flex flex-col -space-y-1">
        <span className="font-headline text-2xl font-bold text-primary tracking-tight">
          SUNBRIDGE
        </span>
        <span className="font-body text-xs text-muted-foreground tracking-widest">
          CONSULTING
        </span>
      </div>
    </Link>
  );
}
