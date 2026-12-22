import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CropProps = {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
};

/** A printed piece: eight crop-mark ticks set off its corners (globals.css `.crop`). */
export default function Crop({ as: Tag = "div", className, children }: CropProps) {
  return <Tag className={cn("crop", className)}>{children}</Tag>;
}
