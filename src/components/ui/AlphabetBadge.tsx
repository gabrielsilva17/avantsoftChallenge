import { cn } from '@/lib/utils';
import { firstMissingLetter } from '@/domain/utils/missingLetter';

interface AlphabetBadgeProps {
  fullName: string;
  className?: string;
}

export function AlphabetBadge({ fullName, className }: AlphabetBadgeProps) {
  const missingLetter = firstMissingLetter(fullName);
  
  return (
    <div 
      className={cn(
        "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium",
        missingLetter === '-' 
          ? "bg-surface border border-border text-muted" 
          : "bg-primary text-white",
        className
      )}
      title={`Primeira letra ausente: ${missingLetter === '-' ? 'Todas presentes' : missingLetter}`}
    >
      {missingLetter}
    </div>
  );
}