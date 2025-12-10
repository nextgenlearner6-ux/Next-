import { GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, textClassName }: { className?: string; textClassName?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="rounded-full bg-primary/20 p-2 text-primary backdrop-blur-sm">
        <GraduationCap className="h-6 w-6" />
      </div>
      <span className={cn('text-xl font-bold text-foreground', textClassName)}>
        NextGen Learner
      </span>
    </div>
  );
}
