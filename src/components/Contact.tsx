import { useEffect, useId, useRef, useState } from "react";
import { Icon, type IconName } from "./Icon";

/** Envelope icon that opens a new email in the visitor's mail app. */
export function EmailIcon({ email }: { email: string }) {
  return (
    <a className="ic" href={`mailto:${email}`} aria-label={`Email ${email}`} title={email}>
      <Icon name="mail" />
      {/* The PDF can't be clicked, so print shows the address. */}
      <span className="print-only">{email}</span>
    </a>
  );
}

/**
 * The email address as text with a Copy button, for visitors with no mail app
 * set up. The button says "Copied" for a moment after it works.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked (insecure page, permissions): the address stays visible to select by hand.
    }
  };

  return (
    <p className="mail-copy">
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" className="copy" onClick={copy}>
        <Icon name={copied ? "check" : "copy"} size={16} />
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </p>
  );
}

const PROFILE_ICONS: Record<string, IconName> = { linkedin: "linkedin", github: "github" };

/** LinkedIn, GitHub and other profiles as icons that open in a new tab. */
export function ProfileIcon({ network, url, rel }: { network: string; url: string; rel?: string }) {
  return (
    <a
      className="ic"
      href={url}
      target="_blank"
      rel={`${rel ? `${rel} ` : ""}noopener noreferrer`}
      title={network}
      aria-label={`${network} (opens in a new tab)`}
    >
      <Icon name={PROFILE_ICONS[network.toLowerCase()] ?? "link"} />
      <span className="print-only" aria-hidden="true">
        {network}
      </span>
    </a>
  );
}

/**
 * Phone icon that shows the number beside it. Clicking anything else
 * (another icon, the page) or pressing Escape hides it again.
 */
export function PhoneReveal({ number }: { number: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span ref={ref} className={open ? "rv open" : "rv"}>
      <button
        type="button"
        className="ic"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Hide phone number" : "Show phone number"}
        title={open ? "Hide phone number" : "Show phone number"}
        onClick={() => setOpen(!open)}
      >
        <Icon name="phone" />
      </button>
      <span className="rv-val" id={id}>
        {number}
      </span>
    </span>
  );
}
