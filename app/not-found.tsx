import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container page-head">
      <span className="label">404</span>
      <h1>Page not found</h1>
      <p className="lede">That page does not exist. Try the project list instead.</p>
      <p><Link href="/work" className="btn btn--secondary">See work</Link></p>
    </div>
  );
}
