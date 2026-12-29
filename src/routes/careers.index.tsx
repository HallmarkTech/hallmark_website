import { createFileRoute, Link } from "@tanstack/react-router";
import { RecruiterCard, VacancyStatus } from "@/components/Vacancy";
import { breadcrumbsJsonLd } from "@/lib/seo";
import { formatDeadline, isClosed, useNow, vacancies } from "@/lib/vacancies";

export const Route = createFileRoute("/careers/")({
  head: () => ({
    meta: [
      { title: "Careers — Hallmark Limited | Jobs in Malawi & Zambia" },
      {
        name: "description",
        content:
          "Current vacancies at Hallmark Limited in Lilongwe, Malawi and Lusaka, Zambia. View roles, requirements, deadlines and how to apply.",
      },
      { property: "og:title", content: "Careers — Hallmark Limited" },
      {
        property: "og:description",
        content: "Current vacancies at Hallmark Limited in Malawi and Zambia.",
      },
      { property: "og:url", content: "https://hallmark.mw/careers" },
    ],
    links: [{ rel: "canonical", href: "https://hallmark.mw/careers" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbsJsonLd([
            { name: "Home", url: "https://hallmark.mw/" },
            { name: "Careers", url: "https://hallmark.mw/careers" },
          ]),
        ),
      },
    ],
  }),
  component: CareersPage,
});

const qualities = [
  "Initiative",
  "Independent judgment",
  "Problem-solving",
  "Systems development",
  "Timely management reporting",
  "Leadership",
  "Teamwork",
  "Professional integrity",
  "Accountability",
  "Digital tools and management information systems",
];

function CareersPage() {
  const now = useNow();
  const openCount = vacancies.filter((v) => !isClosed(v, now)).length;
  const sorted = [...vacancies].sort((a, b) => +isClosed(a, now) - +isClosed(b, now));

  return (
    <>
      <section className="container-x pt-16 pb-12">
        <div className="eyebrow">Careers</div>
        <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold max-w-4xl">
          Build your career with <span className="underline-accent">Hallmark</span>.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-3xl">
          Hallmark Limited is a wholly Malawian-owned enterprise operating from Blantyre and
          Lilongwe, with a commercial presence in Lusaka, Zambia. We are strengthening our capacity
          to deliver world-class solutions with precision, smart technology and accountability.
        </p>
      </section>

      <section className="container-x pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-bold">Vacancies</h2>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {openCount > 0
              ? `${openCount} open ${openCount === 1 ? "position" : "positions"}`
              : "All vacancies are currently closed"}
          </p>
        </div>
        <ul className="mt-8 grid md:grid-cols-2 gap-5">
          {sorted.map((v) => {
            const closed = isClosed(v, now);
            return (
              <li key={v.slug}>
                <Link
                  to="/careers/$slug"
                  params={{ slug: v.slug }}
                  className={`card-soft group flex h-full flex-col transition hover:border-primary ${closed ? "opacity-75" : ""}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-muted-foreground">
                      {v.city}, {v.country}
                    </span>
                    <VacancyStatus closed={closed} />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold transition-colors group-hover:text-primary">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.summary}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6 text-sm">
                    <span className="text-muted-foreground">
                      {closed ? "Closed" : "Apply by"} {formatDeadline(v)}
                    </span>
                    <span className="font-medium text-primary">View role →</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-secondary/40 border-y border-border">
        <div className="container-x py-20 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
          <div>
            <h2 className="font-display text-4xl font-bold">How to apply</h2>
            <p className="mt-5 text-muted-foreground max-w-2xl">
              Submit a cover letter clearly identifying the position applied for and an up-to-date
              CV highlighting relevant qualifications, responsibilities and verifiable professional
              achievements.
            </p>
            <p className="mt-8 font-medium">
              Across all appointments, candidates must demonstrate:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {qualities.map((q) => (
                <li
                  key={q}
                  className="rounded-full bg-card px-3 py-1 text-sm font-medium ring-1 ring-border"
                >
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <RecruiterCard />
        </div>
      </section>
    </>
  );
}
