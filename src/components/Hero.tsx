import type { CV } from "../data/schema";
import { formatPhone } from "../lib/phone";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";

export const PDF_FILE = "Getachew_Abebe_CV.pdf";

const iconFor = (network: string): IconName => (network === "GitHub" ? "github" : "linkedin");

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
              <Reveal kind="email" href={`mailto:${cv.email}`} text={cv.email} />
            </li>
            {cv.phone && (
              <li>
                <Reveal kind="phone" href={`tel:${cv.phone}`} text={formatPhone(cv.phone)} />
              </li>
            )}
            {cv.profiles.map((p) => (
              <li key={p.network}>
                <a href={p.url} rel="me">
                  <Icon name={iconFor(p.network)} />
                  {p.network}
                </a>
              </li>
            ))}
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
