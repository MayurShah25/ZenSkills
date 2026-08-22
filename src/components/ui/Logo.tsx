import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { cn } from '../../lib/utils';

interface LogoProps {
  className?: string;
  isLight?: boolean;
}

export function Logo({ className, isLight = false }: LogoProps) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5 group", className)}>
      <div className="relative flex items-center justify-center w-9 h-9">
        <div className="absolute inset-0 bg-primary-500 rounded-xl rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
        <div className="absolute inset-0 bg-gray-900 rounded-xl -rotate-3 group-hover:-rotate-6 transition-transform duration-300"></div>
        <Layers className="w-5 h-5 text-white relative z-10" />
      </div>
      <span className={cn(
        "text-xl font-extrabold tracking-tight",
        isLight
          ? "text-white"
          : "bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent"
      )}>
        ZEN.Skills
      </span>
    </Link>
  );
}
