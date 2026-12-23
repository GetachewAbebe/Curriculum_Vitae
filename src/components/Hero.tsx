import type { CV } from "../data/schema";
import { CopyEmail } from "./CopyEmail";
import { Icon, type IconName } from "./Icon";

export const PDF_FILE = "Getachew_Abebe_CV.pdf";
export const VCARD_FILE = "Getachew_Abebe.vcf";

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
            <a className="btn ghost" href={VCARD_FILE} download>
              <Icon name="contact" />
              Save contact
            </a>
          </div>
          <ul className="links" aria-label="Contact">
            <li>
              <CopyEmail email={cv.email} />
            </li>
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
