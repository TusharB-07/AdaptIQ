import { cn } from "@/lib/utils"
import { ButtonHTMLAttributes, forwardRef } from "react"

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "px-8 py-3.5 rounded-full font-semibold transition-all duration-300",
          variant === 'primary' ? "glass-button-primary" : "glass-button-ghost",
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
