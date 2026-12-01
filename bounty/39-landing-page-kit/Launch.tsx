"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./Icons";
import {
  emailIsValid,
  Eyebrow,
  Faq,
  FieldError,
  TemplateShell,
} from "./Shared";

function WaitlistForm() {
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  function join(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!emailIsValid(email.trim())) {
      setError("Enter a complete email, like alex@example.com.");
      setSubmittedEmail("");
      document.getElementById("launch-email")?.focus();
      return;
    }
    setError("");
    setSubmittedEmail(email.trim());
  }
  return (
    <form className="mk-waitlist-form" onSubmit={join} noValidate>
      <label htmlFor="launch-email">Your email address</label>
      <div className="mk-waitlist-fields">
        <input
          id="launch-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
            setSubmittedEmail("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "launch-email-error" : "launch-email-note"}
        />
        <button className="mk-button" type="submit">
          Preview the waitlist
        </button>
      </div>
      <div aria-live="polite">
        <FieldError id="launch-email-error">{error}</FieldError>
      </div>
      <p className="mk-form-note" id="launch-email-note">
        Local demo. No subscription, no emails, no data sent.
      </p>
      {submittedEmail && (
        <div className="mk-waitlist-result" role="status">
          <Icon name="check" />
          <div>
            <strong>Your waitlist preview is ready.</strong>
            <p>
              {submittedEmail} passed the email check. Nothing was sent, and you
              have not joined a real mailing list.
            </p>
          </div>
        </div>
      )}
    </form>
  );
}

export function LaunchTemplate() {
  return (
    <TemplateShell
      id="launch"
      links={[
        { label: "The idea", href: "#idea" },
        { label: "What is next", href: "#roadmap" },
      ]}
      action={{ label: "Take the first step", href: "#waitlist" }}
    >
      <section className="mk-launch-hero mk-container">
        <div className="mk-launch-status">
          <span>AN EARLY CONCEPT</span>
          <span>ROOM TO GROW</span>
        </div>
        <div className="mk-launch-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
          <div>
            <Icon name="spark" />
          </div>
          <i />
          <b />
        </div>
        <Eyebrow>A little space for what comes next</Eyebrow>
        <h1>
          Less noise.
          <br />
          <em>More possibility.</em>
        </h1>
        <p className="mk-lead">
          A quieter place to collect the ideas worth keeping.
          <br className="mk-desktop-break" /> And find the next one worth
          making.
        </p>
        <div id="waitlist">
          <WaitlistForm />
        </div>
        <span className="mk-launch-footnote">
          A MIDAS PRODUCT CONCEPT · INTERACTIVE PREVIEW
        </span>
      </section>
      <section id="idea" className="mk-launch-idea mk-container">
        <Eyebrow>The thinking behind it</Eyebrow>
        <h2>
          Some ideas need a moment.
          <br />
          <span className="mk-dim">Give them a place to stay.</span>
        </h2>
        <p>
          Not every thought needs to become a task. This concept explores a
          simple space between a passing idea and a project you are ready to
          start.
        </p>
        <div className="mk-idea-cards">
          <article>
            <Icon name="plus" />
            <h3>Catch the thought.</h3>
            <p>
              A simple place for the line, link or question you want to come
              back to.
            </p>
            <div className="mk-idea-note" aria-hidden="true">
              <span>A THOUGHT WORTH KEEPING</span>
              <strong>
                What if the first step
                <br />
                could be smaller?
              </strong>
              <i />
            </div>
          </article>
          <article>
            <Icon name="layers" />
            <h3>See the connection.</h3>
            <p>
              Bring related ideas closer. Let a useful pattern take shape in its
              own time.
            </p>
            <div className="mk-connection-art" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>THE THREAD</span>
            </div>
          </article>
          <article>
            <Icon name="spark" />
            <h3>Make a little room.</h3>
            <p>
              Keep the ideas that matter in view. Choose one when you are ready
              to move.
            </p>
            <div className="mk-space-art" aria-hidden="true">
              <span />
              <span />
              <span />
              <Icon name="spark" />
            </div>
          </article>
        </div>
      </section>
      <section id="roadmap" className="mk-section mk-roadmap mk-container">
        <div>
          <Eyebrow>A direction, not a deadline</Eyebrow>
          <h2>
            Taking shape.
            <br />
            One question
            <br />
            at a time.
          </h2>
          <p className="mk-section-intro">
            An illustrative roadmap for an early concept. These are areas to
            explore, not released features or delivery promises.
          </p>
        </div>
        <ol>
          <li>
            <span className="mk-roadmap-tag">EXPLORING</span>
            <h3>A useful place to begin.</h3>
            <p>
              Understand how people capture ideas today and where the friction
              appears.
            </p>
          </li>
          <li>
            <span className="mk-roadmap-tag">PROTOTYPING</span>
            <h3>A small first experience.</h3>
            <p>
              Explore a focused way to collect, connect and return to a thought.
            </p>
          </li>
          <li>
            <span className="mk-roadmap-tag">LEARNING</span>
            <h3>Room for real feedback.</h3>
            <p>
              Use what people actually try and say to decide what deserves to
              come next.
            </p>
          </li>
        </ol>
      </section>
      <Faq
        items={[
          {
            question: "Is this a released product?",
            answer:
              "No. This is a landing page template presenting an illustrative product concept. The ideas and roadmap shown here are not claims about an available Agent Midas product.",
          },
          {
            question: "What happens when I try the waitlist?",
            answer:
              "Your email is validated in your browser and a local confirmation appears. No information is sent, stored on a server or added to a real mailing list. Refreshing the page clears the preview.",
          },
          {
            question: "When will it launch?",
            answer:
              "This sample concept has no launch date. Replace this content with verified plans before using the template for a real product.",
          },
        ]}
      />
      <section className="mk-launch-closing mk-container">
        <Icon name="mark" />
        <p>
          Make a little space.
          <br />
          <span>The next good idea might need it.</span>
        </p>
        <a className="mk-text-link" href="#waitlist">
          Try the waitlist preview
        </a>
      </section>
    </TemplateShell>
  );
}
