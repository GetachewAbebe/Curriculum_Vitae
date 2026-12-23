import type { CV } from "../data/schema";

export function Footer({ cv, updated }: { cv: CV; updated: { iso: string; text: string } }) {
  return (
    <footer>
      <div className="w foot">
        <p className="foot-name">{cv.name}</p>
        <ul className="foot-links" aria-label="Contact">
          <li>
            <a href={`mailto:${cv.email}`}>{cv.email}</a>
          </li>
          {cv.profiles.map((p) => (
            <li key={p.network}>
              <a href={p.url}>{p.network}</a>
            </li>
          ))}
        </ul>
        <p className="foot-date">
          Last updated <time dateTime={updated.iso}>{updated.text}</time>
        </p>
      </div>
    </footer>
  );
}
