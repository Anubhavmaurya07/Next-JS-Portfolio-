"use client";

import { useEffect, useRef, useState } from "react";
import * as Toast from "@radix-ui/react-toast";
import { useMutation } from "@tanstack/react-query";
import { XCircle } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import RiseHeading from "@/components/motion/RiseHeading";
import { gsap, MOTION_OK } from "@/components/motion/gsap";
import { cn } from "@/lib/utils";
import { siteConfig, whatsappLink } from "@/lib/site";
import { SERVICE_OPTIONS } from "@/lib/services";

const info: {
  title: string;
  description: string;
  href?: string;
  external?: boolean;
}[] = [
  {
    title: "WhatsApp",
    description: "Chat with me now (fastest reply)",
    href: whatsappLink(),
    external: true,
  },
  {
    title: "Phone",
    description: siteConfig.phone,
    href: `tel:+${siteConfig.whatsapp}`,
  },
  {
    title: "Email",
    description: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    title: "Location",
    // Deliberately city-level: a street address on a public page next to a
    // phone number and photo is an unnecessary personal-safety exposure.
    description: "Mumbai, Maharashtra, India",
  },
];

export type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website?: string; // honeypot — must stay empty
};

/** A field's visible label, set as the site's small label. */
function FieldLabel({
  htmlFor,
  id,
  children,
}: {
  htmlFor: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      id={id}
      className="label mb-[var(--space-sm)] block"
    >
      {children}
    </label>
  );
}

/** The success check: a circle and tick whose stroke draws in (0.4s) when motion is allowed. */
function DrawnCheck() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg || !window.matchMedia(MOTION_OK).matches) return;
    const tween = gsap.fromTo(
      svg.querySelectorAll("[data-stroke]"),
      { strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        duration: 0.4,
        stagger: 0.12,
        ease: "power2.out",
        delay: 0.1,
      },
    );
    return () => {
      tween.kill();
    };
  }, []);
  return (
    <svg
      ref={ref}
      data-anim="check"
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 text-success"
      fill="none"
    >
      <circle
        data-stroke
        cx="12"
        cy="12"
        r="10"
        pathLength={1}
        strokeDasharray="1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        data-stroke
        d="M7.5 12.5l3 3 6-6.5"
        pathLength={1}
        strokeDasharray="1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact() {
  const initialFormData: FormData = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    website: "",
  };

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [open, setOpen] = useState(false);
  const [toastData, setToastData] = useState({ title: "", description: "" });
  const [isSuccess, setIsSuccess] = useState(false);

  // Links from the services page arrive as /contact?service=..., so the
  // service the visitor was just reading about is already selected.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get(
      "service",
    );
    if (
      requested &&
      (SERVICE_OPTIONS as readonly string[]).includes(requested)
    ) {
      setFormData((current) => ({ ...current, service: requested }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Radix's hidden native <select> can report "" while its options are still
  // registering, which used to wipe a service preselected from the URL. No
  // option in the list is empty, so an empty value is never a real choice.
  const handleSelectChange = (value: string): void => {
    if (!value) return;
    setFormData((current) => ({ ...current, service: value }));
  };

  const failed = (reason?: string) => {
    setToastData({
      title: "Your message didn't send",
      // The API's reasons end in a full stop of their own.
      description: `${reason ? `${reason.replace(/[.\s]+$/, "")}. ` : ""}Please try again, or message me on WhatsApp.`,
    });
    setIsSuccess(false);
    setOpen(true);
  };

  const sendEmailMutation = useMutation({
    mutationFn: async (data: FormData) => {
      // fetch only throws when the request never got through.
      const response = await fetch("/api/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(() => {
        throw new Error("Check your internet connection");
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result?.error || "Failed to send email");
      }
      return result;
    },
    onSuccess: (result) => {
      if (result.success) {
        setToastData({
          title: "Message sent",
          description: "Thank you. I'll get back to you as soon as I can.",
        });
        if (typeof window !== "undefined") {
          const audio = new Audio("/success_audio.mp3");
          audio.volume = 1;
          // Browsers block autoplay without a gesture — ignore the rejection.
          audio.play().catch(() => {});
        }
        setIsSuccess(true);
        setFormData(initialFormData);
        setOpen(true);
      } else {
        failed(result?.error);
      }
    },
    onError: (error: Error) => {
      console.error("Error sending email:", error);
      failed(error?.message);
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Radix Select is not a native form control, so `required` on it does
    // nothing — the browser will happily submit with no service chosen.
    if (!formData.service) {
      setToastData({
        title: "Please choose a service",
        description: "Pick what you need help with, then send.",
      });
      setIsSuccess(false);
      setOpen(true);
      return;
    }

    sendEmailMutation.mutate(formData);
  };

  return (
    <>
      <main className="container pb-[var(--space-3xl)]">
        <header className="pb-[var(--space-2xl)] pt-[var(--space-xl)]">
          <RiseHeading
            as="h1"
            className="font-display text-display leading-[1.02] text-ink"
          >
            Let&apos;s work together
          </RiseHeading>
          <p className="mt-[var(--space-md)] max-w-[40rem] text-lead text-ink-2">
            Tell me a little about your business and what you need. I&apos;ll
            get back to you with ideas and a free quote, no technical knowledge
            needed. Prefer to chat?{" "}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="link text-ink"
            >
              Message me on WhatsApp
            </a>
            .
          </p>
        </header>

        <div className="grid gap-y-[var(--space-2xl)] lg:grid-cols-[7fr_4fr] lg:gap-x-[var(--space-3xl)]">
          <section aria-labelledby="form-title">
            <h2
              id="form-title"
              className="font-display text-title leading-[1.2] text-ink"
            >
              Send me a message
            </h2>
            <form
              className="mt-[var(--space-md)] grid gap-[var(--space-lg)] border-t border-ink pt-[var(--space-lg)]"
              onSubmit={handleSubmit}
            >
              <p className="text-sm text-muted">Every field is needed.</p>

              {/* honeypot: hidden from humans, bots fill it in and get silently dropped */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-px w-px opacity-0"
              />

              <div className="grid gap-[var(--space-lg)] md:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="firstName">First name</FieldLabel>
                  <Input
                    id="firstName"
                    type="text"
                    name="firstName"
                    autoComplete="given-name"
                    onChange={handleChange}
                    required
                    value={formData.firstName}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="lastName">Last name</FieldLabel>
                  <Input
                    id="lastName"
                    type="text"
                    name="lastName"
                    autoComplete="family-name"
                    onChange={handleChange}
                    required
                    value={formData.lastName}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    onChange={handleChange}
                    required
                    value={formData.email}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="phone">Phone</FieldLabel>
                  <Input
                    id="phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    onChange={handleChange}
                    required
                    value={formData.phone}
                  />
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="service" id="service-label">
                  What do you need?
                </FieldLabel>
                <Select
                  onValueChange={handleSelectChange}
                  value={formData.service}
                  required
                >
                  <SelectTrigger
                    id="service"
                    aria-labelledby="service-label"
                    className="w-full"
                  >
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {SERVICE_OPTIONS.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label htmlFor="message" className="label block">
                  About your project
                </label>
                <p
                  id="message-hint"
                  className="mb-[var(--space-sm)] mt-[var(--space-3xs)] text-sm text-muted"
                >
                  What does your business do, and what should the website or
                  software do for you?
                </p>
                <Textarea
                  id="message"
                  aria-describedby="message-hint"
                  className="h-[200px]"
                  name="message"
                  onChange={handleChange}
                  required
                  value={formData.message}
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="btn btn--primary w-full sm:w-auto"
                  disabled={sendEmailMutation.isPending}
                >
                  {sendEmailMutation.isPending ? "Sending…" : "Send message"}
                </button>
              </div>
            </form>
          </section>

          <aside aria-labelledby="reach-title">
            <h2
              id="reach-title"
              className="font-display text-title leading-[1.2] text-ink"
            >
              Other ways to reach me
            </h2>
            <dl data-contact-details className="set mt-[var(--space-md)]">
              {info.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-y-[var(--space-3xs)] py-[var(--space-md)]"
                >
                  <dt className="label">{item.title}</dt>
                  <dd className="text-ink">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="link break-words text-ink"
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {item.description}
                      </a>
                    ) : (
                      item.description
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </main>

      <Toast.Provider swipeDirection="right" duration={5000}>
        <Toast.Root
          open={open}
          onOpenChange={setOpen}
          className={cn(
            "flex items-start gap-[var(--space-sm)] rounded-card border bg-paper-hi p-[var(--space-md)] shadow-sheet outline-none",
            "data-[state=open]:animate-in data-[state=open]:slide-in-from-right-full data-[state=open]:duration-200",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-right-full data-[state=closed]:duration-200",
            isSuccess ? "border-success" : "border-error",
          )}
        >
          <div className="mt-[var(--space-3xs)] flex-shrink-0">
            {isSuccess ? (
              <DrawnCheck />
            ) : (
              <XCircle aria-hidden="true" className="h-6 w-6 text-error" />
            )}
          </div>
          <div className="flex-1">
            <Toast.Title className="font-medium text-ink">
              {toastData.title}
            </Toast.Title>
            <Toast.Description className="mt-[var(--space-3xs)] text-sm text-ink-2">
              {toastData.description}
            </Toast.Description>
          </div>
        </Toast.Root>
        <Toast.Viewport className="fixed right-4 top-4 z-[var(--z-toast)] flex w-[22rem] max-w-[90vw] flex-col gap-3 outline-none" />
      </Toast.Provider>
    </>
  );
}
