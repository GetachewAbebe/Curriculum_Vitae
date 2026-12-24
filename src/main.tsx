import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4/opsz.css";
import "./styles/main.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { cv } from "./data/cv";
import { updated } from "./updated";

const root = document.getElementById("root");
if (!root) throw new Error("#root is missing from index.html");

const app = (
  <StrictMode>
    <App cv={cv} updated={updated} />
  </StrictMode>
);

// The build prerenders the page; the dev server does not (its #root holds only the <!--app--> placeholder).
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
