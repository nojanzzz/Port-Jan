import Link from "next/link";
import { nav, site } from "@/content/site";

// Title block, like the corner block of a drawing sheet (BRIEF §8).
export function SiteFooter() {
  // Static pages: the build date, in Bogor time (GMT+7), as YYYY-MM-DD.
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="title-block">
          <div className="title-block__cell">
            <div className="label">Drawn by</div>
            <div className="title-block__value title-block__name">{site.name}</div>
          </div>
          <div className="title-block__cell">
            <div className="label">Location</div>
            <div className="title-block__value">{site.location}</div>
          </div>
          <div className="title-block__cell">
            <div className="label">Rev.</div>
            <div className="title-block__value">{site.revision}</div>
          </div>
          <div className="title-block__cell">
            <div className="label">Date</div>
            <div className="title-block__value"><time dateTime={date}>{date}</time></div>
          </div>
          <div className="title-block__cell title-block__links">
            <ul aria-label="Footer">
              {nav.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.linkedin} rel="me">LinkedIn</a></li>
              <li><a href={site.github} rel="me">GitHub</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
