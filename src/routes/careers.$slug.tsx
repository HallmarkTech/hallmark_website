import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ApplyButton, RecruiterCard, VacancyStatus } from "@/components/Vacancy";
import { breadcrumbsJsonLd, jobPostingJsonLd } from "@/lib/seo";
import { formatDeadline, getVacancy, isClosed, useNow } from "@/lib/vacancies";

export const Route = createFileRoute("/careers/$slug")({
  loader: ({ params }) => {
    const vacancy = getVacancy(params.slug);
    if (!vacancy) throw notFound();
    return { vacancy };
  },
  head: ({ loaderData }) => {
    const v = loaderData?.vacancy;
    if (!v) return { meta: [{ title: "Vacancy not found — Hallmark Limited" }] };
    const url = `https://hallmark.mw/careers/${v.slug}`;
    const title = `${v.title} — Careers at Hallmark Limited`;
    const description = `${v.summary} Duty station: ${v.city}, ${v.country}. Deadline: ${formatDeadline(v)}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        // Expired jobs must not be advertised to search engines.
        ...(isClosed(v)
          ? []
          : [{ type: "application/ld+json", children: JSON.stringify(jobPostingJsonLd(v)) }]),
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbsJsonLd([
              { name: "Home", url: "https://hallmark.mw/" },
              { name: "Careers", url: "https://hallmark.mw/careers" },
              { name: v.title, url },
            ]),
          ),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-x py-32 text-center">
      <h1 className="font-display text-4xl font-bold">Vacancy not found</h1>
      <Link to="/careers" className="btn-primary mt-6 inline-flex">
        View all vacancies
      </Link>
    </div>
  ),
  component: VacancyPage,
});

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function VacancyPage() {
  const { vacancy } = Route.useLoaderData();
  const now = useNow();
  const closed = isClosed(vacancy, now);

  return (
    <article>
      <header className="container-x pt-16 pb-12">
        <Link to="/careers" className="text-sm text-muted-foreground hover:text-primary">
          ← All vacancies
        </Link>
        <h1 className="mt-6 font-display text-4xl md:text-5xl font-bold leading-tight max-w-4xl">
          {vacancy.title}
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-3xl">{vacancy.summary}</p>
      </header>

      <div className="container-x grid lg:grid-cols-[1.6fr_1fr] gap-10 items-start pb-24">
        <aside className="space-y-6 lg:order-2 lg:sticky lg:top-24">
          <div className="card-soft">
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
                <dt className="text-muted-foreground">Status</dt>
                <dd aria-live="polite">
                  <VacancyStatus closed={closed} />
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-border pb-3">
                <dt className="text-muted-foreground">Duty station</dt>
                <dd className="text-right font-medium">
                  {vacancy.city}, {vacancy.country}
                </dd>
              </div>
              <div className="flex justify-between gap-4 pb-3">
                <dt className="text-muted-foreground">Deadline</dt>
                <dd className="text-right font-medium">{formatDeadline(vacancy)}</dd>
              </div>
            </dl>
            <div className="mt-3">
              <ApplyButton key={vacancy.slug} vacancy={vacancy} now={now} />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              {closed
                ? "The deadline has passed and applications are no longer accepted."
                : "Attach a cover letter naming this position and an up-to-date CV highlighting your qualifications, responsibilities and verifiable achievements."}
            </p>
          </div>
          <RecruiterCard />
        </aside>

        <div className="space-y-12 lg:order-1">
          <section>
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              Role and key accountabilities
            </h2>
            <BulletList items={vacancy.accountabilities} />
          </section>
          <section>
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              Minimum qualifications and experience
            </h2>
            <BulletList items={vacancy.requirements} />
          </section>
        </div>
      </div>
    </article>
  );
}
