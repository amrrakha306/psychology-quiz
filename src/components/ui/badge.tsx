import * as React from 'react'

const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = '', ...props }, ref) => (
    <div
      ref={ref}
      className={`inline-flex items-center rounded-full ${className}`}
      {...props}
    />
  )
)
Badge.displayName = 'Badge'

export { Badge }
