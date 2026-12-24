import type { CV } from "../data/schema";
import { heroFacts } from "../lib/facts";
import { formatLocation } from "../lib/location";
import { formatPhone } from "../lib/phone";
import { Icon } from "./Icon";
import { EmailIcon, PhoneReveal, ProfileIcon } from "./Contact";
import { Network } from "./Network";

export const PDF_FILE = "Getachew_Abebe_CV.pdf";

export function Hero({ cv, asOf }: { cv: CV; asOf: string }) {
  const facts = heroFacts(cv, asOf);
  return (
    <header className="hero" id="top">
      <div className="w hero-in">
        <div className="say">
          {facts.current && (
            <p className="now">
              <span className="dot" aria-hidden="true" />
              Now: {facts.current}
            </p>
          )}
          <p className="role">{cv.headline}</p>
          <h1>{cv.name}</h1>
          <p className="sum">{cv.summary}</p>
          <ul className="facts" aria-label="At a glance">
            <li>
              <b>{facts.years}+</b> years in AI and software
            </li>
            <li>
              <b>{facts.roles}</b> roles
            </li>
            <li>
              <b>{facts.orgs}</b> organizations
            </li>
          </ul>
          <ul className="links hero-links" aria-label="Contact">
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
            <li className="cv-dl">
              <a className="btn" href={PDF_FILE} download>
                <Icon name="download" />
                Download CV
              </a>
            </li>
          </ul>
        </div>
        <div className="art">
          <Network />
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
      </div>
    </header>
  );
}
