import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = Omit<HTMLMotionProps<'button'>, 'children'> & {
  children: ReactNode
  variant?: 'primary' | 'soft'
  icon?: ReactNode
}

export function Button({ children, variant = 'primary', icon, className = '', ...rest }: Props) {
  const base =
    'group relative inline-flex min-h-14 items-center justify-center gap-2.5 overflow-hidden rounded-full px-8 font-display text-lg font-semibold tracking-wide outline-none focus-visible:ring-4 focus-visible:ring-rose/40 disabled:opacity-60'
  const styles =
    variant === 'primary'
      ? 'text-white bg-gradient-to-b from-rose to-rose-deep shadow-[0_12px_28px_-10px_rgba(233,78,135,0.7),inset_0_1px_0_rgba(255,255,255,0.45)]'
      : 'text-rose-deep bg-white shadow-[0_10px_24px_-12px_rgba(233,78,135,0.45)] ring-1 ring-petal'

  return (
    <motion.button
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      className={`${base} ${styles} ${className}`}
      {...rest}
    >
      {variant === 'primary' && (
        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 blur-md transition-transform duration-700 ease-out group-hover:translate-x-[420%]" />
      )}
      <span className="relative">{children}</span>
      {icon && <span className="relative transition-transform group-hover:rotate-12">{icon}</span>}
    </motion.button>
  )
}
