import * as React from 'react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'default', ...props }, ref) => {
    const variants = {
      default: '',
      outline: '',
      ghost: '',
    }
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
