import { useId, useState } from "react";
import { Icon } from "./Icon";

interface Props {
  kind: "email" | "phone";
  /** Link target: mailto: or tel: */
  href: string;
  /** What is shown, and copied. */
  text: string;
}

const LABEL = { email: "email address", phone: "phone number" } as const;

/**
 * An icon button that reveals an email address or phone number, with a link
 * to write or call and a copy button. Print always shows the value.
 */
export function Reveal({ kind, href, text }: Props) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const id = useId();
  const label = LABEL[kind];

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(`${kind === "email" ? "Email address" : "Phone number"} copied`);
    } catch {
      setStatus("Could not copy. Select it instead.");
    }
    window.setTimeout(() => setStatus(""), 2500);
  }

  return (
    <span className={open ? "rv open" : "rv"}>
      <button
        type="button"
        className="rv-btn"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${open ? "Hide" : "Show"} ${label}`}
        title={`${open ? "Hide" : "Show"} ${label}`}
        onClick={() => setOpen(!open)}
      >
        <Icon name={kind === "email" ? "mail" : "phone"} />
      </button>
      <span className="rv-val" id={id}>
        <span className="rv-pi">
          <Icon name={kind === "email" ? "mail" : "phone"} />
        </span>
        <a href={href}>{text}</a>
        <button type="button" className="copy-btn" onClick={copy} aria-label={`Copy ${label}`}>
          <Icon name="copy" size={16} />
        </button>
      </span>
      <span className="toast" role="status" aria-live="polite">
        {status}
      </span>
    </span>
  );
}
