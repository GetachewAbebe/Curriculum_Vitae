import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";
import { Icon } from "./Icon";

export const SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
] as const;

const IDS = SECTIONS.map((s) => s.id);

export function Nav({ name }: { name: string }) {
  const active = useActiveSection(IDS);
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <div className="topbar">
      <div className="w topbar-in">
        <a className="brand" href="#top">
          {name}
        </a>
        <nav aria-label="Sections">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="theme"
          onClick={toggle}
          aria-label={theme ? `Switch to ${next} theme` : "Switch theme"}
          title={theme ? `Switch to ${next} theme` : "Switch theme"}
        >
          <Icon name="theme" size={18} />
        </button>
      </div>
    </div>
  );
}
