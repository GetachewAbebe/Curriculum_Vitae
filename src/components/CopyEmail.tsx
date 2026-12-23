import { useState } from "react";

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
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" className="copy-btn" onClick={copy} aria-label="Copy email address">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            fill="currentColor"
            d="M8 7V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-3v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h3Zm2 0h6a1 1 0 0 1 1 1v6h2V5h-9v2ZM6 9v9h9V9H6Z"
          />
        </svg>
      </button>
      <span className="toast" role="status" aria-live="polite">
        {status}
      </span>
    </span>
  );
}
