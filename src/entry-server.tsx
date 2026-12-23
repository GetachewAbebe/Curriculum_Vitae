import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { cv } from "./data/cv";
import { updated } from "./updated";

export { cv };

export function render(): string {
  return renderToString(
    <StrictMode>
      <App cv={cv} updated={updated} />
    </StrictMode>,
  );
}

export { cvSchema } from "./data/schema";
export { toJsonLd, toJsonResume, toVCard } from "./lib/exports";
export { VCARD_FILE } from "./components/Hero";
