import { useState } from "react";
import { RECRUITER, applyHref, isClosed, type Vacancy } from "@/lib/vacancies";

export function VacancyStatus({ closed }: { closed: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
        closed ? "bg-muted text-muted-foreground" : "bg-accent text-accent-foreground"
      }`}
    >
      {closed ? "Closed" : "Open"}
    </span>
  );
}

/** Opens an application email, or shows the vacancy as closed once its deadline passes. */
export function ApplyButton({ vacancy, now }: { vacancy: Vacancy; now: number }) {
  const [closedOnClick, setClosedOnClick] = useState(false);

  if (closedOnClick || isClosed(vacancy, now)) {
    return (
      <button type="button" disabled className="btn-ghost w-full cursor-not-allowed opacity-70">
        Vacancy closed
      </button>
    );
  }
  return (
    <a
      href={applyHref(vacancy)}
      onClick={(e) => {
        if (isClosed(vacancy)) {
          e.preventDefault();
          setClosedOnClick(true);
        }
      }}
      className="btn-primary w-full"
    >
      Apply by email →
    </a>
  );
}

export function RecruiterCard() {
  return (
    <div className="card-soft">
      <div className="flex items-center gap-4">
        <img
          src={RECRUITER.logo}
          alt="BR & Associates logo"
          className="h-16 w-auto shrink-0 rounded-lg bg-white object-contain ring-1 ring-border"
        />
        <div>
          <div className="font-display text-lg font-bold">{RECRUITER.name}</div>
          <div className="text-sm text-muted-foreground">Executive Search &amp; Recruitment</div>
        </div>
      </div>
      <p className="mt-5 text-sm text-muted-foreground">
        Retained by Hallmark Limited to manage recruitment for these appointments.
      </p>
      <div className="mt-4 border-t border-border pt-4 text-sm">
        <div className="font-medium">{RECRUITER.contact}</div>
        <div className="text-muted-foreground">{RECRUITER.address}</div>
        <a
          href={`mailto:${RECRUITER.email}`}
          className="mt-1 inline-block break-all text-primary hover:underline"
        >
          {RECRUITER.email}
        </a>
      </div>
    </div>
  );
}
