import { useMemo } from "react";
import { useActiveSection } from "../hooks/useActiveSection";
import { ThemeMenu } from "./ThemeMenu";

export interface NavSection {
  id: string;
  label: string;
}

export function Nav({ name, sections }: { name: string; sections: NavSection[] }) {
  const key = sections.map((s) => s.id).join(" ");
  const ids = useMemo(() => key.split(" "), [key]);
  const active = useActiveSection(ids);

  return (
    <div className="topbar">
      <div className="w topbar-in">
        <a className="brand" href="#top">
          {name}
        </a>
        <nav aria-label="Sections">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeMenu />
      </div>
    </div>
  );
}
