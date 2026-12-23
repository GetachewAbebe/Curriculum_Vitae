import type { CV } from "../data/schema";
import { formatPhone } from "../lib/phone";
import { EmailIcon, PhoneReveal } from "./Contact";

export function Footer({ cv, updated }: { cv: CV; updated: { iso: string; text: string } }) {
  return (
    <footer>
      <div className="w foot">
        <p className="foot-name">{cv.name}</p>
        <ul className="foot-links" aria-label="Contact">
          <li>
            <EmailIcon email={cv.email} />
          </li>
          {cv.phone && (
            <li>
              <PhoneReveal number={formatPhone(cv.phone)} />
            </li>
          )}
          {cv.profiles.map((p) => (
            <li key={p.network}>
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                {p.network}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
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
