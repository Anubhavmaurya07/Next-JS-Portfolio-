import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Classes for the crop-marked wrapper (an input cannot draw its own marks). */
  wrapperClassName?: string
}

export const fieldClasses =
  "w-full rounded-card border border-muted bg-paper-hi px-4 text-base text-ink placeholder:text-muted outline-none transition-colors duration-short ease-out hover:border-ink-2 focus-visible:border-ink disabled:cursor-not-allowed disabled:opacity-50"

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, wrapperClassName, type, ...props }, ref) => {
    return (
      <span className={cn("crop crop--focus block", wrapperClassName)}>
        <input
          type={type}
          className={cn("flex h-12", fieldClasses, className)}
          ref={ref}
          {...props}
        />
      </span>
    )
  }
)
Input.displayName = "Input"

export { Input }
