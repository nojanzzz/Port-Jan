import Link from "next/link";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <div>© {new Date().getFullYear()} {site.name}</div>
          <div>{site.location}</div>
        </div>
        <ul aria-label="Footer">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li><a href={`mailto:${site.email}`}>Email</a></li>
          <li><a href={site.linkedin} rel="me">LinkedIn</a></li>
          <li><a href={site.github} rel="me">GitHub</a></li>
        </ul>
      </div>
    </footer>
  );
}
