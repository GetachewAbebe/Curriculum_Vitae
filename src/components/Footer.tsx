import type { CV } from "../data/schema";
import { formatPhone } from "../lib/phone";
import { PhoneReveal, ProfileIcon } from "./Contact";
import { PDF_FILE } from "./Hero";
import { Icon } from "./Icon";

interface Props {
  cv: CV;
  updated: { iso: string; text: string };
}

/** Closing contact section and a slim bottom bar. Not printed: the PDF header has the contacts. */
export function Footer({ cv, updated }: Props) {
  return (
    <footer>
      <section className="band contact" id="contact" aria-labelledby="h-contact">
        <div className="w rail">
          <h2 id="h-contact">Contact</h2>
          <div>
            <p className="contact-lead">{cv.contactLine}</p>
            <div className="actions">
              <a className="btn" href={`mailto:${cv.email}`}>
                <Icon name="mail" />
                Email me
              </a>
              <a className="btn ghost" href={PDF_FILE} download>
                <Icon name="download" />
                Download CV
              </a>
            </div>
            <ul className="links" aria-label="Other ways to connect">
              {cv.phone && (
                <li>
                  <PhoneReveal number={formatPhone(cv.phone)} />
                </li>
              )}
              {cv.profiles.map((p) => (
                <li key={p.network}>
                  <ProfileIcon network={p.network} url={p.url} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <div className="foot-bar">
        <div className="w foot">
          <p>
            © {updated.iso.slice(0, 4)} {cv.name}
          </p>
          <p className="foot-date">
            Last updated <time dateTime={updated.iso}>{updated.text}</time>
          </p>
          <a className="top" href="#top">
            Back to top
            <Icon name="up" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
