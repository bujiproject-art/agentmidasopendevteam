"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./Icons";
import {
  downloadText,
  emailIsValid,
  Eyebrow,
  FieldError,
  TemplateShell,
} from "./Shared";

interface Inquiry {
  name: string;
  email: string;
  service: string;
  brief: string;
}
interface InquiryErrors {
  name?: string;
  email?: string;
  brief?: string;
}

function InquiryForm() {
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [draft, setDraft] = useState<Inquiry | null>(null);
  const [downloaded, setDownloaded] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const inquiry: Inquiry = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      service: String(data.get("service") ?? ""),
      brief: String(data.get("brief") ?? "").trim(),
    };
    const nextErrors: InquiryErrors = {};
    if (inquiry.name.length < 2)
      nextErrors.name = "Please enter at least 2 characters for your name.";
    if (!emailIsValid(inquiry.email))
      nextErrors.email = "Enter a complete email, like alex@example.com.";
    if (inquiry.brief.length < 20)
      nextErrors.brief = "Tell us a little more. Use at least 20 characters.";
    setErrors(nextErrors);
    setDraft(null);
    setDownloaded(false);
    setDownloadError("");
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      const field = form.elements.namedItem(firstError);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    setDraft(inquiry);
  }
  function download() {
    if (!draft) return;
    setDownloaded(false);
    setDownloadError("");
    try {
      downloadText(
        "midas-project-inquiry.txt",
        `MIDAS STUDIO — PROJECT INQUIRY DRAFT\nLocal template demo. This inquiry has NOT been sent.\n\nName: ${draft.name}\nEmail: ${draft.email}\nProject focus: ${draft.service}\n\nPROJECT BRIEF\n${draft.brief}\n\nNext step: review this draft and share it through your chosen contact channel.\n`,
      );
      setDownloaded(true);
    } catch {
      setDownloadError(
        "Your browser could not start the download. Please try again. Your inquiry draft is still here.",
      );
    }
  }
  return (
    <form
      className="mk-inquiry-form"
      onSubmit={submit}
      noValidate
      onChange={(event) => {
        const field = event.target;
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement
        ) {
          const name = field.name;
          if (name === "name" || name === "email" || name === "brief") {
            setErrors((current) => {
              const next = { ...current };
              delete next[name];
              return next;
            });
          }
        }
        if (draft) {
          setDraft(null);
          setDownloaded(false);
          setDownloadError("");
        }
      }}
    >
      <div className="mk-form-heading">
        <span>YOUR PROJECT, IN A FEW WORDS</span>
        <span className="mk-demo-tag">LOCAL DEMO</span>
      </div>
      <div className="mk-form-row">
        <div className="mk-field">
          <label htmlFor="studio-name">Your name</label>
          <input
            id="studio-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Alex Taylor"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "studio-name-error" : undefined}
          />
          <FieldError id="studio-name-error">{errors.name}</FieldError>
        </div>
        <div className="mk-field">
          <label htmlFor="studio-email">Email address</label>
          <input
            id="studio-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="alex@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "studio-email-error" : undefined}
          />
          <FieldError id="studio-email-error">{errors.email}</FieldError>
        </div>
      </div>
      <div className="mk-field">
        <label htmlFor="studio-service">What are you working on?</label>
        <div className="mk-field-select">
          <select
            id="studio-service"
            name="service"
            defaultValue="A new product or landing page"
          >
            <option>A new product or landing page</option>
            <option>A clearer brand and story</option>
            <option>A launch plan</option>
            <option>I am still exploring</option>
          </select>
          <Icon name="chevron" />
        </div>
      </div>
      <div className="mk-field">
        <label htmlFor="studio-brief">Tell us about your idea</label>
        <textarea
          id="studio-brief"
          name="brief"
          rows={4}
          minLength={20}
          maxLength={3000}
          required
          placeholder="What are you making, who is it for, and where do you need a hand?"
          aria-invalid={Boolean(errors.brief)}
          aria-describedby={
            errors.brief ? "studio-brief-error" : "studio-brief-hint"
          }
        />
        <p id="studio-brief-hint" className="mk-field-hint">
          A few sentences is a good start. 20–3,000 characters.
        </p>
        <FieldError id="studio-brief-error">{errors.brief}</FieldError>
      </div>
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="mk-field-error">
          Check the highlighted fields, then create your draft.
        </p>
      )}
      <button className="mk-button mk-form-submit" type="submit">
        Create inquiry draft
      </button>
      <p className="mk-form-note">
        This demo prepares a draft in this page. Nothing is sent or saved to a
        server.
      </p>
      {draft && (
        <div className="mk-form-result">
          <div role="status">
            <Icon name="check" />
            <h3>Your inquiry draft is ready.</h3>
          </div>
          <p>
            Thanks, {draft.name}. Your{" "}
            <strong>{draft.service.toLowerCase()}</strong> brief is ready to
            review. It has <strong>not been sent</strong>.
          </p>
          <p>Download a copy before leaving this page.</p>
          <button
            className="mk-button mk-button-outline"
            type="button"
            onClick={download}
            aria-describedby={
              downloadError ? "studio-download-error" : undefined
            }
          >
            <Icon name="download" />
            Download inquiry draft
          </button>
          {downloadError && (
            <p
              id="studio-download-error"
              className="mk-field-error"
              role="alert"
            >
              {downloadError}
            </p>
          )}
          {downloaded && (
            <p className="mk-download-status" role="status">
              Draft download started. You can review the text file before
              sharing it.
            </p>
          )}
        </div>
      )}
    </form>
  );
}

export function StudioTemplate() {
  return (
    <TemplateShell
      id="studio"
      links={[
        { label: "What we shape", href: "#expertise" },
        { label: "Our approach", href: "#approach" },
      ]}
      action={{ label: "Start a conversation", href: "#inquiry" }}
    >
      <section className="mk-studio-hero mk-container">
        <Eyebrow>Independent thinking. Considered design.</Eyebrow>
        <div className="mk-studio-headline">
          <h1>
            Ideas with
            <br />
            <em>an edge.</em>
          </h1>
          <div className="mk-studio-art" aria-hidden="true">
            <div className="mk-studio-art-squares">
              <span />
              <span />
              <span />
              <span />
            </div>
            <span className="mk-studio-art-label">
              GOOD THINGS
              <br />
              TAKE SHAPE.
            </span>
          </div>
        </div>
        <div className="mk-studio-hero-bottom">
          <p>
            For the ideas that need a clear story,
            <br />a distinct identity and a purposeful first step.
          </p>
          <a className="mk-text-link" href="#inquiry">
            Tell us what you have in mind
          </a>
          <span className="mk-studio-concept">A MIDAS STUDIO CONCEPT</span>
        </div>
      </section>
      <section className="mk-studio-statement mk-container">
        <p>
          Make it clear.
          <br />
          Make it <em>mean something.</em>
        </p>
        <div>
          <span>STRATEGY / DESIGN / LAUNCH</span>
          <p>
            Good design starts with the right question. Understand the problem,
            find the story, and turn it into an experience people can follow.
          </p>
        </div>
      </section>
      <section id="expertise" className="mk-section mk-container">
        <div className="mk-section-heading">
          <div>
            <Eyebrow>What we shape</Eyebrow>
            <h2>
              From first thought
              <br />
              to first impression.
            </h2>
          </div>
          <p>
            Three connected areas of focus. One clear direction for the work.
          </p>
        </div>
        <div className="mk-service-list">
          {[
            {
              title: "Find your point of view.",
              category: "Brand & positioning",
              text: "Make the offer clear before making it beautiful. Define the audience, the value and the language that brings them together.",
              tags: ["Positioning", "Messaging", "Creative direction"],
              icon: "target" as const,
            },
            {
              title: "Give the idea a form.",
              category: "Digital design",
              text: "Turn the story into a focused digital experience. Design a page that feels distinct, works on a small screen and has a clear next step.",
              tags: ["Landing pages", "Visual systems", "Product concepts"],
              icon: "layers" as const,
            },
            {
              title: "Make the first move count.",
              category: "Launch direction",
              text: "Bring the pieces together before the page goes out into the world. Review the content, the flow and the experience from end to end.",
              tags: ["Launch planning", "Content review", "Experience checks"],
              icon: "spark" as const,
            },
          ].map((service) => (
            <article key={service.category}>
              <div className="mk-service-category">
                <Icon name={service.icon} />
                <span>{service.category}</span>
              </div>
              <div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul>
                  {service.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="mk-small-note">
          Example service scope for this template. No availability or pricing is
          implied.
        </p>
      </section>
      <section id="approach" className="mk-studio-approach">
        <div className="mk-container">
          <div className="mk-section-heading">
            <div>
              <Eyebrow>A shared way forward</Eyebrow>
              <h2>
                Thoughtful work.
                <br />
                Open conversations.
              </h2>
            </div>
            <p>
              A simple process that leaves room for the important questions.
            </p>
          </div>
          <div className="mk-approach-grid">
            <article>
              <span>DISCOVER</span>
              <h3>Start with the real question.</h3>
              <p>
                Talk through the idea, the audience and the constraints. Agree
                on what the work needs to achieve.
              </p>
            </article>
            <article>
              <span>SHAPE</span>
              <h3>Find a direction together.</h3>
              <p>
                Explore a considered concept. Make the choices visible, discuss
                what works, and refine the details.
              </p>
            </article>
            <article>
              <span>REFINE</span>
              <h3>Make it ready to meet people.</h3>
              <p>
                Bring the story and design together. Review the experience and
                prepare a clear handover.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section
        id="inquiry"
        className="mk-section mk-studio-inquiry mk-container"
      >
        <div>
          <Eyebrow>A good place to begin</Eyebrow>
          <h2>
            What are
            <br />
            you imagining?
          </h2>
          <p className="mk-section-intro">
            A rough idea is enough. Put the essentials in a short brief and
            leave with something useful to share.
          </p>
          <div className="mk-inquiry-aside">
            <Icon name="message" />
            <p>
              Your idea stays in this page.
              <br />
              Create a draft. Review it. Keep a copy.
            </p>
          </div>
        </div>
        <InquiryForm />
      </section>
    </TemplateShell>
  );
}
