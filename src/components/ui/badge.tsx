import * as React from 'react'

const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = '', ...props }, ref) => (
    <div
      ref={ref}
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${className}`}
      {...props}
    />
  )
)
Badge.displayName = 'Badge'

export { Badge }
