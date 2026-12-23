import type { CV } from "../data/schema";
import { formatLocation } from "../lib/location";
import { formatPhone } from "../lib/phone";
import { Icon } from "./Icon";
import { EmailIcon, PhoneReveal, ProfileIcon } from "./Contact";

export const PDF_FILE = "Getachew_Abebe_CV.pdf";

export function Hero({ cv }: { cv: CV }) {
  return (
    <header className="hero" id="top">
      <div className="w hero-in">
        <div className="say">
          <p className="role">{cv.headline}</p>
          <h1>{cv.name}</h1>
          <p className="sum">{cv.summary}</p>
          <div className="actions">
            <a className="btn" href={PDF_FILE} download>
              <Icon name="download" />
              Download CV
            </a>
          </div>
          <ul className="links" aria-label="Contact">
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
                <ProfileIcon network={p.network} url={p.url} rel="me" />
              </li>
            ))}
            {cv.location && (
              <li className="loc">
                <Icon name="pin" />
                {formatLocation(cv.location)}
              </li>
            )}
          </ul>
        </div>
        <figure className="por">
          <img
            src="portrait.webp"
            width={765}
            height={900}
            alt={`Portrait of ${cv.name}`}
            fetchPriority="high"
          />
        </figure>
      </div>
    </header>
  );
}
