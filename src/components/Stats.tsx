import { companiesWorkedWith, countriesInUse, shippedSystems, yearsOfExperience } from "@/lib/site";
import { cn } from "@/lib/utils";

// Numbers chosen for business owners, not developers: a client cares how much
// real work has shipped and where it runs. Set as plain figures, so they are
// in the server HTML from the start.
const stats = () =>
  [
    { figure: `${yearsOfExperience()}+`, label: "Years of experience", num: yearsOfExperience() },
    { figure: String(shippedSystems), label: "Systems shipped", num: shippedSystems },
    { figure: String(companiesWorkedWith), label: "Companies built for", num: companiesWorkedWith },
    { figure: String(countriesInUse), label: "Countries in use", num: countriesInUse },
  ].filter((s) => s.num > 0);

export default function Stats({ className }: { className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-x-[var(--space-lg)] border-t border-ink lg:grid-cols-4", className)}>
      {stats().map((s) => (
        <div key={s.label} data-stat data-reveal className="flex flex-col-reverse gap-[var(--space-2xs)] border-b border-rule py-[var(--space-lg)] lg:border-b-0">
          <dt className="text-sm text-muted">{s.label}</dt>
          <dd className="num font-display text-section leading-none text-ink">{s.figure}</dd>
        </div>
      ))}
    </dl>
  );
}
