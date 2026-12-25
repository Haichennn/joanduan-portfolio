import Link from "next/link";

const metaLabel =
  "font-mono text-[10px] uppercase tracking-wider text-[var(--mute)] mb-1";
const metaValue = "font-sans text-sm text-[var(--ink)]";
const headerLink =
  "text-[var(--ink)] hover:text-[var(--accent)] transition-colors";
const paragraph =
  "font-sans text-base md:text-lg text-[var(--ink)]/75 leading-relaxed mb-6 max-w-2xl";

export default function WayBackPage() {
  return (
    <main className="bg-[var(--base)] min-h-screen">
      <article className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <div className="mb-16">
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--mute)] hover:text-[var(--accent)] transition-colors"
          >
            ← back to projects
          </Link>
        </div>

        <header className="mb-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
            RESEARCH / LAB COURSE
          </p>
          <h1 className="font-display text-5xl md:text-6xl text-[var(--ink)] tracking-tight leading-[1.05] mb-8">
            WayBack
          </h1>
          <p className="font-sans text-lg md:text-xl text-[var(--ink)]/75 leading-relaxed max-w-2xl">
            A web app that brings back the places a traveller has already
            saved, at the moment they become relevant. Built and evaluated in
            a TUM lab course in summer 2026.
          </p>

          <div className="mt-12 flex flex-wrap gap-x-12 gap-y-4">
            <div>
              <p className={metaLabel}>Role</p>
              <p className={metaValue}>
                Frontend, interaction design, user study, diary study · team
                of two with Swayamsidh Mohanty
              </p>
            </div>
            <div>
              <p className={metaLabel}>Timeline</p>
              <p className={metaValue}>April – July 2026</p>
            </div>
            <div>
              <p className={metaLabel}>Context</p>
              <p className={metaValue}>
                TUM Lab Course · Projects in Recommender Systems
              </p>
            </div>
            <div>
              <p className={metaLabel}>Stack</p>
              <p className={metaValue}>
                React 19 · Vite · Leaflet · hand-written CSS
              </p>
            </div>
            <div>
              <p className={metaLabel}>Status</p>
              <p className={metaValue}>Finished in July 2026</p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.15em]">
            <a
              href="/papers/wayback-report.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={headerLink}
            >
              Report (PDF) →
            </a>
            <a
              href="https://wayback-one.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={headerLink}
            >
              Live demo →
            </a>
            <a
              href="https://github.com/dhalakau/WayBack"
              target="_blank"
              rel="noopener noreferrer"
              className={headerLink}
            >
              Code →
            </a>
          </div>
        </header>

        <section>
          <h2 className="font-display text-3xl text-[var(--ink)] tracking-tight mb-6">
            The question.
          </h2>
          <p className={paragraph}>
            Sappelli, Verberne and Kraaij (2017) compared three context-aware
            methods for re-finding office documents and found that none of
            them wins on every criterion. We asked whether this still holds
            when the documents are saved places and the user is a traveller.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-[var(--ink)] tracking-tight mb-6 mt-16">
            What we built.
          </h2>
          <p className={paragraph}>
            A map-based web app that only ever shows places the user has
            saved. Three tabs rank the same places with the three methods: For
            this moment, Based on history, and Near you. Every recommendation
            comes with a short reason, and a compare view puts the three
            rankings side by side.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-[var(--ink)] tracking-tight mb-6 mt-16">
            How we evaluated it.
          </h2>
          <p className={paragraph}>
            In four ways: an offline experiment on simulated Munich tourist
            sessions, a one-week diary study in which we both used the app and
            logged 48 observations, a user study with a survey (five
            participants) and think-aloud sessions (six), and automated tests.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-[var(--ink)] tracking-tight mb-6 mt-16">
            What we found.
          </h2>
          <p className={paragraph}>
            No single method was best on every criterion, as in the original
            paper. The method with the highest offline precision was not the
            one people found most useful: three of five survey participants
            picked the ranking for the current moment. Participants understood
            the tab labels, but several read &quot;Near you&quot; as a
            distance sort, although the ranking behind it works differently.
            Two participants first took the app for a general map or a trip
            planner, so the app does not yet explain its own purpose.
          </p>
        </section>

        <section>
          <h2 className="font-display text-3xl text-[var(--ink)] tracking-tight mb-6 mt-16">
            Limits and who did what.
          </h2>
          <p className={paragraph}>
            Five survey responses and six sessions give a direction, not a
            measurement. The offline experiment runs on simulated sessions,
            and the app is a single-user prototype. I did the frontend, the
            interaction design and design system, the user study, and the
            diary study. Swayamsidh Mohanty did the backend, the
            implementation of the three methods, the evaluation pipeline, and
            the deployment. We used Claude Code as a coding and drafting
            assistant. The report explains how.
          </p>
        </section>

        <div className="mt-20 pt-12 border-t border-[var(--ink)]/10">
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
          >
            ← back to all projects
          </Link>
        </div>
      </article>
    </main>
  );
}
