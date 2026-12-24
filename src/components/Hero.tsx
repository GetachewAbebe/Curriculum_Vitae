import type { CV } from "../data/schema";
import { heroFacts } from "../lib/facts";
import { formatLocation } from "../lib/location";
import { formatPhone } from "../lib/phone";
import { useEdit } from "../edit/context";
import { AddButton, Ed, EdRow, ItemTools } from "../edit/fields";
import { Icon } from "./Icon";
import { EmailIcon, PhoneReveal, ProfileIcon } from "./Contact";
import { Network } from "./Network";

export const PDF_FILE = "Getachew_Abebe_CV.pdf";

export function Hero({ cv, asOf }: { cv: CV; asOf: string }) {
  const facts = heroFacts(cv, asOf);
  const { editing } = useEdit();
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
          <h1>
            <Ed path={["name"]} value={cv.name} label="Name" />
          </h1>
          <p className="role">
            <Ed path={["headline"]} value={cv.headline} label="Headline" />
          </p>
          <p className="sum">
            <Ed path={["summary"]} value={cv.summary} label="Summary" />
          </p>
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
          {editing && <ContactEditor cv={cv} />}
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

/** Contact details that show as icons on the page, edited as fields. Edit mode only. */
function ContactEditor({ cv }: { cv: CV }) {
  const { insert } = useEdit();
  return (
    <div className="ed-panel">
      <p className="ed-panel-title">Contact details</p>
      <EdRow path={["email"]} value={cv.email} label="Email" type="email" />
      <EdRow
        path={["phone"]}
        value={cv.phone}
        label="Phone"
        type="tel"
        placeholder="+251910214944"
        optional
      />
      <EdRow path={["location", "city"]} value={cv.location?.city} label="City" optional />
      <EdRow path={["location", "country"]} value={cv.location?.country} label="Country" optional />
      <EdRow path={["location", "note"]} value={cv.location?.note} label="Location note" optional />
      <p className="ed-panel-title">Profiles</p>
      {cv.profiles.map((p, i) => (
        <div key={i} className="ed-profile">
          <EdRow path={["profiles", i, "network"]} value={p.network} label="Network" />
          <EdRow path={["profiles", i, "url"]} value={p.url} label="Link" type="url" />
          <EdRow path={["profiles", i, "username"]} value={p.username} label="Username" />
          <ItemTools path={["profiles", i]} label="profile" count={cv.profiles.length} />
        </div>
      ))}
      <AddButton
        label="profile"
        onAdd={() => insert(["profiles"], { network: "Website", url: "https://example.com", username: "me" })}
      />
      <p className="ed-note">
        The badge (&ldquo;Now: …&rdquo;) and the figures under the summary come from your experience: the role
        marked Present and its dates.
      </p>
    </div>
  );
}
