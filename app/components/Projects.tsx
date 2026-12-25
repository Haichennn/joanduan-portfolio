import ProjectCard from "./ProjectCard";

function VisualMapPin() {
  const vLines = [100, 200, 300, 400, 500, 600, 700];
  const hLines = [75, 150, 225, 300, 375];
  const pins = [
    { cx: 140, cy: 120 },
    { cx: 250, cy: 280 },
    { cx: 380, cy: 180 },
    { cx: 550, cy: 340 },
    { cx: 640, cy: 100 },
    { cx: 700, cy: 250 },
  ];
  return (
    <svg viewBox="0 0 800 450" className="w-full h-full" fill="none">
      {vLines.map((x) => (
        <line key={`v${x}`} x1={x} y1="0" x2={x} y2="450" stroke="var(--ink)" strokeOpacity="0.08" strokeWidth="1" />
      ))}
      {hLines.map((y) => (
        <line key={`h${y}`} x1="0" y1={y} x2="800" y2={y} stroke="var(--ink)" strokeOpacity="0.08" strokeWidth="1" />
      ))}

      <path
        d="M 140 120 Q 260 100 380 180 T 470 250"
        stroke="var(--ink)"
        strokeOpacity="0.2"
        strokeWidth="1"
        fill="none"
      />

      {pins.map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r="6" stroke="var(--ink)" strokeOpacity="0.5" strokeWidth="1.5" />
      ))}

      <circle cx="470" cy="250" r="7" fill="var(--accent)" />

      <text x="780" y="430" textAnchor="end" className="font-mono" fontSize="10" fill="var(--ink)" fillOpacity="0.4" letterSpacing="1">
        TOURIST RE-FINDING
      </text>
    </svg>
  );
}

function VisualRepoAudit() {
  const dims = [
    { label: "DOCS", score: 82 },
    { label: "ARCH", score: 91 },
    { label: "MAINT", score: 74 },
    { label: "TEST", score: 88, accent: true },
    { label: "SEC", score: 67 },
  ];
  const barX = 220;
  const barMax = 460;
  const rowH = 44;
  const top = 80;

  return (
    <svg viewBox="0 0 800 450" className="w-full h-full" fill="none">
      <text x="60" y="50" className="font-mono" fontSize="11" fill="var(--ink)" fillOpacity="0.5" letterSpacing="2">
        REPOLENS // 5-DIMENSIONAL AUDIT
      </text>

      <line x1="60" y1="70" x2="740" y2="70" stroke="var(--ink)" strokeOpacity="0.15" strokeWidth="1" />

      {dims.map((d, i) => {
        const y = top + i * rowH;
        const w = (d.score / 100) * barMax;
        return (
          <g key={d.label}>
            <text
              x="60"
              y={y + 22}
              className="font-mono"
              fontSize="12"
              fill="var(--ink)"
              fillOpacity="0.7"
              letterSpacing="1"
            >
              {d.label}
            </text>
            <line
              x1={barX}
              y1={y + 18}
              x2={barX + barMax}
              y2={y + 18}
              stroke="var(--ink)"
              strokeOpacity="0.12"
              strokeWidth="8"
            />
            <line
              x1={barX}
              y1={y + 18}
              x2={barX + w}
              y2={y + 18}
              stroke={d.accent ? "var(--accent)" : "var(--ink)"}
              strokeOpacity={d.accent ? undefined : 0.55}
              strokeWidth="8"
            />
            <text
              x={barX + barMax + 18}
              y={y + 22}
              className="font-mono"
              fontSize="12"
              fill="var(--ink)"
              fillOpacity="0.6"
            >
              {d.score}
            </text>
          </g>
        );
      })}

      <line x1="60" y1="320" x2="740" y2="320" stroke="var(--ink)" strokeOpacity="0.15" strokeWidth="1" />

      <text x="60" y="350" className="font-mono" fontSize="11" fill="var(--ink)" fillOpacity="0.5" letterSpacing="2">
        VERDICT
      </text>
      <rect x="220" y="335" width="180" height="22" stroke="var(--accent)" strokeWidth="1.5" fill="none" />
      <text x="310" y="351" textAnchor="middle" className="font-mono" fontSize="11" fill="var(--accent)" letterSpacing="2">
        ADOPT WITH CAUTION
      </text>

      <text x="60" y="395" className="font-mono" fontSize="11" fill="var(--ink)" fillOpacity="0.5" letterSpacing="2">
        SCORE
      </text>
      <text x="220" y="395" className="font-mono" fontSize="14" fill="var(--ink)" fillOpacity="0.8">
        80 / 100
      </text>

      <text x="780" y="430" textAnchor="end" className="font-mono" fontSize="10" fill="var(--ink)" fillOpacity="0.4" letterSpacing="1">
        STREAMED VIA SSE
      </text>
    </svg>
  );
}

export function VisualScoreSeparation() {
  const bandH = 26;
  const rows = [
    {
      label: "RAW TEXT",
      y: 150,
      nonDup: { x: 160, w: 250 },
      dup: { x: 366, w: 274 },
      overlap: { x: 366, w: 44 },
      value: "0.112",
      strong: false,
    },
    {
      label: "SUMMARY",
      y: 300,
      nonDup: { x: 160, w: 230 },
      dup: { x: 381, w: 259 },
      overlap: { x: 381, w: 9 },
      value: "0.023",
      strong: true,
    },
  ];

  return (
    <svg viewBox="0 0 800 450" className="w-full h-full" fill="none">
      <text x="60" y="48" className="font-mono" fontSize="11" fill="var(--ink)" fillOpacity="0.5" letterSpacing="2">
        SCORE OVERLAP // DUPLICATES VS NON-DUPLICATES
      </text>
      <line x1="60" y1="68" x2="740" y2="68" stroke="var(--ink)" strokeOpacity="0.15" strokeWidth="1" />

      <text x="285" y="98" textAnchor="middle" className="font-mono" fontSize="10" fill="var(--ink)" fillOpacity="0.45" letterSpacing="1">
        NON-DUPLICATES
      </text>
      <text x="515" y="98" textAnchor="middle" className="font-mono" fontSize="10" fill="var(--ink)" fillOpacity="0.45" letterSpacing="1">
        DUPLICATES
      </text>

      {rows.map((r) => (
        <g key={r.label}>
          <text x="60" y={r.y + 5} className="font-mono" fontSize="12" fill="var(--ink)" fillOpacity="0.7" letterSpacing="1">
            {r.label}
          </text>

          <line
            x1="160"
            y1={r.y + 42}
            x2="700"
            y2={r.y + 42}
            stroke="var(--ink)"
            strokeOpacity="0.15"
            strokeWidth="1"
          />

          <rect
            x={r.nonDup.x}
            y={r.y - bandH / 2}
            width={r.nonDup.w}
            height={bandH}
            stroke="var(--ink)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <rect
            x={r.dup.x}
            y={r.y - bandH / 2}
            width={r.dup.w}
            height={bandH}
            stroke="var(--ink)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <rect
            x={r.overlap.x}
            y={r.y - bandH / 2}
            width={r.overlap.w}
            height={bandH}
            fill="var(--accent)"
            fillOpacity={r.strong ? 0.9 : 0.35}
          />

          <text
            x={r.overlap.x + r.overlap.w / 2}
            y={r.y + 62}
            textAnchor="middle"
            className="font-mono"
            fontSize="12"
            fill={r.strong ? "var(--accent)" : "var(--ink)"}
            fillOpacity={r.strong ? undefined : 0.6}
          >
            {r.value}
          </text>
          <line
            x1={r.overlap.x + r.overlap.w / 2}
            y1={r.y + bandH / 2 + 4}
            x2={r.overlap.x + r.overlap.w / 2}
            y2={r.y + 48}
            stroke="var(--ink)"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        </g>
      ))}

      <text x="780" y="430" textAnchor="end" className="font-mono" fontSize="10" fill="var(--ink)" fillOpacity="0.4" letterSpacing="1">
        MEDIAN TOP1-TOP2 MARGIN 0.126 → 0.256
      </text>
    </svg>
  );
}

const projects = [
  {
    id: "repolens",
    slug: "repolens",
    anchor: "project-repolens",
    category: "AI / AGENTS",
    title: "Repolens",
    description:
      "An agentic AI repository auditor. Paste any GitHub URL, get a structured 5-dimensional audit (documentation, architecture, maintenance, testing, security) in under a minute, plus decision memos, dependency due diligence, and side-by-side repo comparison.",
    tags: [
      "Python",
      "FastAPI",
      "LangGraph",
      "MCP",
      "Anthropic API",
      "Docker",
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Railway",
      "Vercel",
    ],
    status: "live" as const,
    year: "2026.05",
    liveUrl: "https://repolens-audit.vercel.app",
    codeUrl: "https://github.com/Haichennn/repolens",
    secondaryUrl: "/projects/repolens",
    visual: <VisualRepoAudit />,
  },
  {
    id: "ivi-defect-triage",
    slug: "ivi-defect-triage",
    anchor: "project-ivi-defect-triage",
    category: "AI / RESEARCH",
    title:
      "IVI Defect Triage: Does Symptom Normalization Improve Duplicate Detection?",
    description:
      "A controlled ablation study on whether normalizing noisy defect reports into one-sentence symptom summaries improves embedding-based duplicate detection, extended into a full triage pipeline and a tool-use agent.",
    tags: ["Python", "Anthropic API (tool use)", "Voyage AI", "NumPy"],
    status: "live" as const,
    year: "2026.09",
    liveUrl: "/projects/ivi-defect-triage",
    codeUrl: "https://github.com/Haichennn/symptom-normalization-retrieval",
    visual: <VisualScoreSeparation />,
  },
  {
    id: "wayback",
    slug: "wayback",
    anchor: "project-wayback",
    category: "RESEARCH / LAB COURSE",
    title: "WayBack",
    description:
      "A web app that brings back the places a traveller has already saved, at the moment they become relevant. Lab course project in a team of two. I did the frontend, the interaction design, the user study and the diary study.",
    tags: ["React 19", "Vite", "Leaflet", "CSS"],
    status: "live" as const,
    year: "2026.04 – 2026.07",
    liveUrl: "/projects/wayback",
    secondaryUrl: "https://wayback-one.vercel.app/",
    visual: <VisualMapPin />,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-24 md:mb-32">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--mute)] mb-6 md:mb-8">
            <span aria-hidden="true">– </span>PROJECTS<span aria-hidden="true"> –</span>
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-[var(--ink)] leading-[1.05] tracking-tight mb-6">
            What I&apos;m working on.
          </h2>
          <p className="font-sans text-base text-[var(--mute)] leading-relaxed max-w-xl">
            Three projects. All live.
          </p>
        </header>

        <div>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} {...p} isFirst={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
