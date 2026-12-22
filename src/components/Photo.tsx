import Image from "next/image";
import { cn } from "@/lib/utils";
import Redline from "@/components/studio/Redline";

type PhotoProps = {
  className?: string;
  /** Crop marks and redline are part of the page's load entrance. */
  entering?: boolean;
};

/** Anubhav's portrait as a square proof: crop-marked, its real size redlined beneath. */
export default function Photo({ className, entering }: PhotoProps) {
  return (
    <figure className={cn("m-0", className)}>
      <div data-photo data-anim={entering ? "enter-marks" : undefined} className="crop relative aspect-square w-full rounded-card bg-paper-2">
        <Image
          src="/profile.png"
          alt="Anubhav Maurya"
          fill
          priority
          sizes="(min-width: 960px) 26rem, 80vw"
          className="rounded-card object-cover"
        />
      </div>
      <Redline width={880} height={880} className="mt-4" entering={entering} />
    </figure>
  );
}
