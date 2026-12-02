import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merge Tailwind classes, letting later ones win (shadcn-vue convention)
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
