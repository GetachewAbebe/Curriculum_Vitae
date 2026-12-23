import type { CV } from "../data/schema";
import { CopyEmail } from "./CopyEmail";

export const PDF_FILE = "Getachew_Abebe_CV.pdf";
export const VCARD_FILE = "Getachew_Abebe.vcf";

export function Hero({ cv }: { cv: CV }) {
  return (
    <header className="hero" id="top">
      <div className="w">
        <div className="say">
          <h1>{cv.name}</h1>
          <p className="role">{cv.headline}</p>
          <p className="sum">{cv.summary}</p>
          <div className="go">
            <a className="btn" href={PDF_FILE} download>
              Download PDF
            </a>
            <CopyEmail email={cv.email} />
            {cv.profiles.map((p) => (
              <a key={p.network} href={p.url} rel="me">
                {p.network}
              </a>
            ))}
            <a className="vcf" href={VCARD_FILE} download>
              Save contact
            </a>
          </div>
        </div>
        <div className="por">
          <img
            src="portrait.webp"
            width={765}
            height={900}
            alt={`Portrait of ${cv.name}`}
            fetchPriority="high"
          />
        </div>
      </div>
    </header>
  );
}
