import type { CV } from "../data/schema";
import { formatPhone } from "../lib/phone";
import { CopyEmail, PhoneReveal, ProfileIcon } from "./Contact";
import { PDF_FILE } from "./Hero";
import { useEdit } from "../edit/context";
import { Ed } from "../edit/fields";
import { Icon, type IconName } from "./Icon";
import { Network } from "./Network";

interface Props {
  cv: CV;
  updated: { iso: string; text: string };
}

/** Closing contact section and a slim bottom bar. Not printed: the PDF header has the contacts. */
export function Footer({ cv, updated }: Props) {
  const { editing } = useEdit();
  return (
    <>
      <PdfFooter cv={cv} />
      <footer>
        <section className="band contact" id="contact" aria-labelledby="h-contact">
          <Network className="net contact-net" />
          <div className="w rail">
            <h2 id="h-contact">Contact</h2>
            <div className="contact-grid">
              <div className="contact-say">
                {(cv.availability || editing) && (
                  <p className="now">
                    <span className="dot" aria-hidden="true" />
                    <Ed
                      path={["availability"]}
                      value={cv.availability}
                      label="Availability badge"
                      placeholder="Availability badge (optional)"
                      optional
                    />
                  </p>
                )}
                <p className="contact-title">
                  Let&rsquo;s build something <em>intelligent</em> together.
                </p>
                <p className="contact-lead">
                  <Ed path={["contactLine"]} value={cv.contactLine} label="Closing line" />
                </p>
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
    </>
  );
}

const PROFILE_ICON: Record<string, IconName> = { linkedin: "linkedin", github: "github" };

/**
 * A slim teal band that ends the PDF, with clickable LinkedIn, GitHub, email
 * and phone icons and no text. Hidden on screen, where the footer above does the job.
 */
function PdfFooter({ cv }: { cv: CV }) {
  const links: { href: string; icon: IconName; label: string }[] = [
    ...cv.profiles.map((p) => ({
      href: p.url,
      icon: PROFILE_ICON[p.network.toLowerCase()] ?? "link",
      label: p.network,
    })),
    { href: `mailto:${cv.email}`, icon: "mail", label: `Email ${cv.email}` },
    ...(cv.phone
      ? [{ href: `tel:${cv.phone}`, icon: "phone" as const, label: `Call ${formatPhone(cv.phone)}` }]
      : []),
  ];
  return (
    <div className="pdf-foot">
      <ul className="w">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} aria-label={l.label} title={l.label}>
              <Icon name={l.icon} size={13} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
