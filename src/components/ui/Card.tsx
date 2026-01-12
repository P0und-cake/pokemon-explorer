import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`rounded-lg bg-gray-800 p-4 shadow-lg ${className}`}>
      {children}
    </div>
  );
}
