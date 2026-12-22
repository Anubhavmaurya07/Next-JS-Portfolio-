import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description: "Experience, education and technical skills of Anubhav Maurya, Full Stack Developer.",
  path: "/resume",
});

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
