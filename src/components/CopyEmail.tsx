import { useState } from "react";
import { Icon } from "./Icon";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email address copied");
    } catch {
      setStatus("Could not copy. Select the address instead.");
    }
    window.setTimeout(() => setStatus(""), 2500);
  }

  return (
    <span className="copy">
      <a href={`mailto:${email}`}>
        <Icon name="mail" />
        {email}
      </a>
      <button type="button" className="copy-btn" onClick={copy} aria-label="Copy email address">
        <Icon name="copy" size={16} />
      </button>
      <span className="toast" role="status" aria-live="polite">
        {status}
      </span>
    </span>
  );
}
