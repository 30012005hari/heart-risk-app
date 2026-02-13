import * as React from "react"

export const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className = "", ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium text-white transition-colors 
      bg-white/10 hover:bg-white/20 disabled:opacity-50 ${className}`}
      {...props}
    />
  )
})
Button.displayName = "Button"
