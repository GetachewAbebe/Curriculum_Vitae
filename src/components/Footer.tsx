import type { CV } from "../data/schema";

export function Footer({ cv, updated }: { cv: CV; updated: { iso: string; text: string } }) {
  return (
    <footer>
      <div className="w">
        <a href={`mailto:${cv.email}`}>{cv.email}</a>
        {cv.profiles.map((p) => (
          <a key={p.network} href={p.url}>
            {p.network}
          </a>
        ))}
        <span>
          Last updated <time dateTime={updated.iso}>{updated.text}</time>
        </span>
      </div>
    </footer>
  );
}
