'use client';

import { ArrowUpRight } from 'lucide-react';

interface ArrowBadgeButtonProps {
  label: string;
  dark?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
}

export default function ArrowBadgeButton({
  label,
  dark = false,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
}: ArrowBadgeButtonProps) {
  if (dark) {
    // variante sobre fondo claro: botón oscuro
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`inline-flex items-center gap-3 rounded-full pl-5 pr-1.5 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 bg-zinc-950 text-white hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        {label}
        <span className="w-7 h-7 rounded-full flex items-center justify-center bg-lime-300 text-zinc-950">
          <ArrowUpRight size={14} />
        </span>
      </button>
    );
  }

  // variante por defecto: lima sobre oscuro
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-3 rounded-full pl-5 pr-1.5 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 bg-lime-300 text-zinc-950 hover:bg-lime-200 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {label}
      <span className="w-7 h-7 rounded-full flex items-center justify-center bg-zinc-950 text-white">
        <ArrowUpRight size={14} />
      </span>
    </button>
  );
}
