import type { CV } from "../data/schema";
import { formatPhone } from "../lib/phone";
import { CopyEmail, PhoneReveal, ProfileIcon } from "./Contact";
import { PDF_FILE } from "./Hero";
import { Icon } from "./Icon";
import { Network } from "./Network";

interface Props {
  cv: CV;
  updated: { iso: string; text: string };
}

/** Closing contact section and a slim bottom bar. Not printed: the PDF header has the contacts. */
export function Footer({ cv, updated }: Props) {
  return (
    <footer>
      <section className="band contact" id="contact" aria-labelledby="h-contact">
        <Network className="net contact-net" />
        <div className="w rail">
          <h2 id="h-contact">Contact</h2>
          <div className="contact-grid">
            <div className="contact-say">
              {cv.availability && (
                <p className="now">
                  <span className="dot" aria-hidden="true" />
                  {cv.availability}
                </p>
              )}
              <p className="contact-title">
                Let&rsquo;s build something <em>intelligent</em> together.
              </p>
              <p className="contact-lead">{cv.contactLine}</p>
            </div>
            <div className="contact-card">
              <p className="card-label">Email</p>
              <CopyEmail email={cv.email} />
              <div className="card-actions">
                <a className="btn" href={`mailto:${cv.email}`}>
                  <Icon name="mail" />
                  Email me
                </a>
                <a className="btn ghost" href={PDF_FILE} download>
                  <Icon name="download" />
                  Download CV
                </a>
              </div>
              <div className="card-more">
                <p className="card-label">Elsewhere</p>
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
