import type React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Redline from "./Redline";

type ProofProps = {
  src: string;
  alt: string;
  /** Real pixel width of the file; also drawn on the redline. */
  width: number;
  /** Real pixel height of the file; also drawn on the redline. */
  height: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Redline and crop marks are part of a load entrance. */
  entering?: boolean;
  /** Optional caption under the redline. */
  children?: React.ReactNode;
};

/** A screenshot shown as a proof: crop-marked, true colour, its real size redlined beneath. */
export default function Proof({ src, alt, width, height, priority, sizes, className, entering, children }: ProofProps) {
  return (
    <figure className={cn("m-0", className)}>
      <div className="crop" data-anim={entering ? "enter-marks" : undefined}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes ?? "(min-width: 960px) 50vw, 100vw"}
          className="block h-auto w-full rounded-card"
        />
      </div>
      <Redline width={width} height={height} className="mt-4" entering={entering} />
      {children ? <figcaption className="mt-2">{children}</figcaption> : null}
    </figure>
  );
}
