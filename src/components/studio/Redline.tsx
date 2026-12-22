import { cn } from "@/lib/utils";

type RedlineProps = {
  /** The real width in pixels, read from the image file. */
  width: number;
  /** The real height in pixels, read from the image file. */
  height: number;
  className?: string;
  /** Part of a load entrance: start hidden under `html.js` until GSAP takes over. */
  entering?: boolean;
};

/**
 * The signature: an orange dimension line with end ticks and the piece's
 * true size between, in the label voice. Decorative, so hidden from
 * assistive tech (the image's alt text carries the meaning).
 */
export default function Redline({ width, height, className, entering }: RedlineProps) {
  return (
    <div aria-hidden="true" data-anim={entering ? "enter" : "redline"} className={cn("redline", className)}>
      <span className="redline__line" />
      <span className="label num">
        {width} × {height}
      </span>
      <span className="redline__line" />
    </div>
  );
}
