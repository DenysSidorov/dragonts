/** shadcn-style button looks, usable on buttons, links and Base UI parts alike. */
const base = 'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-55 [&_svg]:shrink-0'
const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  outline: 'border border-border bg-card hover:bg-muted',
  ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
}
const sizes = { sm: 'h-8 px-2.5', md: 'h-9 px-3.5', lg: 'h-11 px-5 text-base' }

export const button = (variant: keyof typeof variants = 'primary', size: keyof typeof sizes = 'md') => `${base} ${variants[variant]} ${sizes[size]}`
