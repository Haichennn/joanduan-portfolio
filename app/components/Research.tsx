import Link from "next/link";

const dateLine =
  "font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--mute)] mb-2";
const entryTitle =
  "font-display text-2xl md:text-3xl text-[var(--ink)] mb-2 leading-tight";
const subLine =
  "font-mono text-[11px] uppercase tracking-wide text-[var(--mute)] mb-6";
const body =
  "font-sans text-base text-[var(--ink)]/85 leading-relaxed mb-4";
const closing = "font-sans text-sm text-[var(--mute)] leading-relaxed";
const entryLink =
  "inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-small)] border-b border-[var(--accent)] pb-0.5 hover:gap-3 transition-all duration-200 cursor-pointer";

export default function Research() {
  return (
    <section id="research" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 md:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--mute)] mb-6 md:mb-8">
            <span aria-hidden="true">– </span>RESEARCH<span aria-hidden="true"> –</span>
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-[var(--ink)] leading-[1.1] tracking-tight">
            Research and writing.
          </h2>
        </header>

        <div className="space-y-12">
          <article className="pl-6 md:pl-8 max-w-3xl">
            <p className={dateLine}>
              2026 – present · Bachelor thesis · in progress
            </p>
            <h3 className={entryTitle}>
              Game Design Workflows and Pain Points: An Interview Study with
              Game Design Practitioners
            </h3>
            <p className={subLine}>
              Social Computing Research Group, TUM · Supervisor: Julian Geheeb
              · Examiner: Prof. Dr. Georg Groh
            </p>
            <p className={body}>
              Semi-structured interviews with professional game designers
              about their day-to-day workflow, their tools, and the challenges
              they run into. My supervisor led the interviews. I recruited
              participants through LinkedIn outreach, joined as second
              interviewer, and asked follow-up questions. Between November and
              December 2026 we held 21 interviews. Together with seven
              interviews from an earlier round, the thesis analyzes 28
              transcripts with thematic analysis and derives requirements for
              future design tools.
            </p>
            <p className={closing}>
              The study is ongoing. Results are not public yet.
            </p>
          </article>

          <article className="pl-6 md:pl-8 max-w-3xl">
            <p className={dateLine}>
              April – July 2026 · Lab course report · with Swayamsidh Mohanty
            </p>
            <h3 className={entryTitle}>
              WayBack: A Context-Aware Recommender System for Re-Finding
              Personal Information in Tourism
            </h3>
            <p className={subLine}>
              TUM Lab Course · Projects in Recommender Systems
            </p>
            <p className={body}>
              WayBack is a web app that brings back the places a traveller has
              already saved, at the moment they become relevant. We adapted
              three recommendation methods from a 2017 paper on re-finding
              office documents to tourism, and evaluated the app with an
              offline experiment, a one-week diary study, a user study, and
              automated tests.
            </p>
            <p className={body}>
              My part was the frontend and interaction design, the user study
              (a survey with five participants and six think-aloud sessions),
              and the diary study. In the survey, three of five participants
              found the ranking for the current moment most useful, although a
              different method had the highest offline precision. In the
              think-aloud sessions, several participants read the tab
              &quot;Near you&quot; as a distance sort, although the ranking
              behind it works differently.
            </p>
            <p className={closing}>Course report, not peer-reviewed.</p>

            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6">
              <a
                href="/papers/wayback-report.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={entryLink}
              >
                Report (PDF)
                <span>→</span>
              </a>
              <Link href="/projects/wayback" className={entryLink}>
                Project page
                <span>→</span>
              </Link>
              <a
                href="https://github.com/dhalakau/WayBack"
                target="_blank"
                rel="noopener noreferrer"
                className={entryLink}
              >
                Code
                <span>→</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
