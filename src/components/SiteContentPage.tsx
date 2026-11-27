import {
  contentPages,
  pageNavigation,
} from "@/data/content-page-data";

import "@/styles/legacy-portfolio.css";
import "@/styles/legacy-sector-and-metrics.css";
import "@/styles/legacy-site-navigation.css";
import "@/styles/legacy-content-pages.css";

type PageKey = keyof typeof contentPages;
type Page = (typeof contentPages)[PageKey];

function PageHeader({ currentFile }: { currentFile: PageKey }) {
  return (
    <header className="wrap topbar">
      <a className="brand" href="/#home">
        <span className="brand-mark">S</span>
        <span>Dr. SP Suriyaraj, PhD., PDF(IIT Madras)</span>
      </a>
      <nav aria-label="Main navigation" className="nav">
        {pageNavigation.map(({ label, href, file }) => (
          <a
            aria-current={file === currentFile ? "page" : undefined}
            href={href}
            key={file}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function PageHero({ page }: { page: Page }) {
  const statistic =
    page.kind === "publications" || page.kind === "patents" ? page.entries.length : null;

  return (
    <section className="content-hero wrap">
      <div className="content-hero-copy">
        <p className="content-eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        {page.kind !== "feature" && <p className="content-hero-description">{page.description}</p>}
      </div>
      {statistic !== null ? (
        <div className="content-hero-stat" aria-label={`${statistic} entries`}>
          <strong>{String(statistic).padStart(2, "0")}</strong>
          <span>{page.kind === "patents" ? "patents" : "publications"}</span>
        </div>
      ) : page.kind === "feature" && page.title !== "Products" ? (
        <span className="content-hero-mark" aria-hidden="true">
          SPS
        </span>
      ) : null}
    </section>
  );
}

function CitationList({ entries }: { entries: readonly string[] }) {
  return (
    <ol className="publication-list">
      {entries.map((entry, index) => (
        <li className="publication-item" key={entry}>
          <span className="entry-number">{String(index + 1).padStart(2, "0")}</span>
          <p>{entry}</p>
        </li>
      ))}
    </ol>
  );
}

function PatentList({ entries }: { entries: readonly { title: string; details: string; status: string }[] }) {
  return (
    <ol className="patent-list">
      {entries.map((entry, index) => (
        <li className="patent-item" key={entry.title}>
          <span className="entry-number">{String(index + 1).padStart(2, "0")}</span>
          <div className="patent-copy">
            <h2>{entry.title}</h2>
            <p>{entry.details}</p>
          </div>
          <span className={`patent-status patent-status-${entry.status.toLowerCase()}`}>
            {entry.status}
          </span>
        </li>
      ))}
    </ol>
  );
}

function ProfileCard({
  member,
}: {
  member: { name: string; role?: string; image: string; imageZoom?: boolean };
}) {
  return (
    <article className="person-card">
      <div className={`person-photo${member.imageZoom ? " person-photo-zoom" : ""}`}>
        <img src={member.image} alt={member.name} loading="lazy" decoding="async" />
      </div>
      <div>
        <h3>{member.name}</h3>
        {member.role && <p>{member.role}</p>}
      </div>
    </article>
  );
}

function TeamContent({ team }: { team: (typeof contentPages)["team-research-people.html"]["team"] }) {
  return (
    <div className="team-content">
      <article className="team-lead">
        <img src={team.lead.image} alt={team.lead.name} decoding="async" />
        <div className="team-lead-copy">
          <p className="team-lead-label">Research lead</p>
          <h2>{team.lead.name}</h2>
          <p className="team-lead-role">{team.lead.role}</p>
          <p className="team-lead-bio">{team.lead.bio}</p>
        </div>
      </article>

      <section className="team-group" aria-labelledby="team-heading">
        <div className="team-group-heading">
          <p>Research team</p>
          <h2 id="team-heading">Team</h2>
        </div>
        <div className="people-grid">
          {team.staff.map((member) => (
            <ProfileCard key={member.name} member={member} />
          ))}
        </div>
      </section>

      <section className="team-group" aria-labelledby="interns-heading">
        <div className="team-group-heading">
          <p>Early-career researchers</p>
          <h2 id="interns-heading">Research interns</h2>
        </div>
        <div className="people-grid">
          {team.interns.map((member) => (
            <ProfileCard key={member.name} member={member} />
          ))}
        </div>
      </section>
    </div>
  );
}

function FeatureContent({ page }: { page: Extract<Page, { kind: "feature" }> }) {
  return (
    <article className="capability-card">
      <span className="capability-number">01</span>
      <div>
        <p className="capability-label">{page.eyebrow}</p>
        <p className="capability-description">{page.description}</p>
      </div>
      <span className="capability-accent" aria-hidden="true">
        ↗
      </span>
    </article>
  );
}

export default function SiteContentPage({ currentFile }: { currentFile: PageKey }) {
  const page = contentPages[currentFile];

  return (
    <>
      <PageHeader currentFile={currentFile} />
      <main className={`content-page content-page-${page.kind}`}>
        <PageHero page={page} />
        <section className="content-body wrap" aria-label={page.title}>
          {page.kind === "publications" && <CitationList entries={page.entries} />}
          {page.kind === "patents" && <PatentList entries={page.entries} />}
          {page.kind === "team" && <TeamContent team={page.team} />}
          {page.kind === "feature" && <FeatureContent page={page} />}
        </section>
      </main>
      <footer>
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Dr. S. P. Suriyaraj</span>
          <span>Coimbatore, Tamil Nadu · suriyaraj@rathinam.in · +91 88706 97986</span>
        </div>
      </footer>
    </>
  );
}