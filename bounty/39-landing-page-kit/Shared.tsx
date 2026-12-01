"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  getTemplate,
  isTemplateId,
  templates,
  type FaqItem,
  type TemplateId,
} from "./content";
import { Icon } from "./Icons";
import { kitRoutes } from "./routes";

export interface NavItem {
  label: string;
  href: string;
}
export interface TemplateShellProps {
  id: TemplateId;
  links: readonly NavItem[];
  action: NavItem;
  children: ReactNode;
}

export function Brand({ label }: { label?: string }) {
  return (
    <a className="mk-brand" href={kitRoutes.gallery}>
      <Icon name="mark" />
      <span>MIDAS</span>
      {label && <span className="mk-brand-label"> {label}</span>}
    </a>
  );
}

export function TemplateTools({ current }: { current: TemplateId }) {
  const id = useId();
  return (
    <aside className="mk-tools" aria-label="Template collection">
      <a
        href={kitRoutes.gallery}
        aria-label="Collection — back to template gallery"
      >
        <Icon name="grid" />
        <span>Collection</span>
      </a>
      <span className="mk-tools-divider" />
      <label className="mk-sr-only" htmlFor={id}>
        Preview another template
      </label>
      <div className="mk-select-wrap">
        <select
          id={id}
          value={current}
          onChange={(event) => {
            const id = event.target.value;
            if (isTemplateId(id))
              window.location.assign(kitRoutes.template(id));
          }}
        >
          {templates.map((template) => (
            <option key={template.id} value={template.id}>
              {template.category}
            </option>
          ))}
        </select>
        <Icon name="chevron" />
      </div>
    </aside>
  );
}

export function TemplateShell({
  id,
  links,
  action,
  children,
}: TemplateShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  return (
    <div className={`mk-root mk-${id}`}>
      <a className="mk-skip" href="#main-content">
        Skip to content
      </a>
      <header className="mk-header mk-container">
        <Brand label={getTemplate(id).category} />
        <button
          ref={menuButton}
          className="mk-menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls={navId}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        <nav
          id={navId}
          className={`mk-nav${menuOpen ? " mk-nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            className="mk-button mk-button-small"
            href={action.href}
            onClick={() => setMenuOpen(false)}
          >
            {action.label}
          </a>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="mk-footer mk-container">
        <Brand />
        <p>Illustrative template. Try it locally, make it your own.</p>
        <a href="https://agentmidas.xyz/developers">
          Agent Midas developer program
        </a>
      </footer>
      <TemplateTools current={id} />
    </div>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`mk-eyebrow ${className}`}>{children}</p>;
}

export function Faq({
  items,
  id = "questions",
}: {
  items: readonly FaqItem[];
  id?: string;
}) {
  return (
    <section id={id} className="mk-section mk-faq mk-container">
      <div>
        <Eyebrow>A little more clarity</Eyebrow>
        <h2>
          Good questions.
          <br />
          Straight answers.
        </h2>
      </div>
      <div className="mk-faq-list">
        {items.map((item) => (
          <details key={item.question}>
            <summary>
              {item.question}
              <Icon name="plus" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function downloadText(filename: string, text: string): void {
  let url: string | undefined;
  let link: HTMLAnchorElement | undefined;
  let started = false;
  try {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    url = URL.createObjectURL(blob);
    link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    started = true;
  } finally {
    try {
      link?.remove();
    } catch {
      // Cleanup must not hide the original download failure.
    }
    if (url !== undefined) {
      const objectUrl = url;
      const revoke = () => {
        try {
          URL.revokeObjectURL(objectUrl);
        } catch {
          // A cleanup failure must not create an uncaught timer error.
        }
      };
      if (started) {
        // Give the browser time to start reading a successful download.
        window.setTimeout(revoke, 1000);
      } else {
        revoke();
      }
    }
  }
}

export function FieldError({
  id,
  children,
}: {
  id: string;
  children?: string;
}) {
  return children ? (
    <p id={id} className="mk-field-error">
      {children}
    </p>
  ) : null;
}

// Practical validation for unquoted addresses; this does not verify delivery.
export function emailIsValid(email: string): boolean {
  if (email.length > 254) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (
    local.length > 64 ||
    !/^[a-z0-9!#$%&'*+/=?^_\x60{|}~.-]+$/i.test(local) ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..")
  )
    return false;
  const labels = domain.split(".");
  return (
    labels.length >= 2 &&
    labels.every((label) =>
      /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label),
    )
  );
}
