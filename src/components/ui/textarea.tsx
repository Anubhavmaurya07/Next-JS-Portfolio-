import * as React from "react"

import { cn } from "@/lib/utils"
import { fieldClasses } from "./input"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Classes for the crop-marked wrapper (a textarea cannot draw its own marks). */
  wrapperClassName?: string
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, wrapperClassName, ...props }, ref) => {
    return (
      <span className={cn("crop crop--focus block", wrapperClassName)}>
        <textarea
          className={cn("flex min-h-[160px] py-3", fieldClasses, className)}
          ref={ref}
          {...props}
        />
      </span>
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
