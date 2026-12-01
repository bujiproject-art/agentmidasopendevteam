"use client";

import { useState } from "react";
import { guideChapters, launchChecklist } from "./content";
import { Icon } from "./Icons";
import { downloadText, Eyebrow, TemplateShell } from "./Shared";

function GuideBook() {
  return (
    <div
      className="mk-book-scene"
      role="img"
      aria-label="The Midas Field Guide cover: Make your next move"
    >
      <div className="mk-book-shadow" />
      <div className="mk-book">
        <div className="mk-book-spine" />
        <div className="mk-book-cover">
          <span className="mk-book-edition">
            THE MIDAS
            <br />
            FIELD GUIDE
          </span>
          <div className="mk-book-rule" />
          <strong>
            Make
            <br />
            your next
            <br />
            move.
          </strong>
          <p>
            A practical guide to
            <br />a clearer landing page.
          </p>
          <div className="mk-book-symbol" aria-hidden="true">
            <span />
            <span />
            <Icon name="spark" />
          </div>
          <div className="mk-book-bottom">
            <Icon name="mark" />
            <span>CLARITY BEFORE COMPLEXITY.</span>
          </div>
        </div>
        <div className="mk-book-pages" />
      </div>
      <span className="mk-book-scene-caption">
        A small guide for a thoughtful first step.
      </span>
    </div>
  );
}

export function GuideTemplate() {
  const [downloaded, setDownloaded] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  function download() {
    setDownloaded(false);
    setDownloadError("");
    try {
      downloadText("midas-launch-checklist.txt", launchChecklist);
      setDownloaded(true);
    } catch {
      setDownloadError(
        "Your browser could not start the download. Please try again. The checklist is still available.",
      );
    }
  }
  return (
    <TemplateShell
      id="guide"
      links={[
        { label: "Inside the guide", href: "#chapters" },
        { label: "The checklist", href: "#checklist" },
      ]}
      action={{ label: "Read a chapter", href: "#chapters" }}
    >
      <section className="mk-guide-hero mk-container">
        <div className="mk-guide-hero-copy">
          <Eyebrow>A practical resource for a clearer launch</Eyebrow>
          <h1>
            Clarity
            <br />
            comes <em>first.</em>
          </h1>
          <p className="mk-lead">
            Before the launch, the layout and the last-minute changes, there is
            one useful question: what do people need to understand?
          </p>
          <p className="mk-guide-intro">
            Four short chapters to help you answer it. A practical checklist to
            take the thinking further.
          </p>
          <div className="mk-actions">
            <a href="#chapters" className="mk-button">
              Open the field guide
            </a>
            <a href="#checklist" className="mk-text-link">
              Get the checklist
            </a>
          </div>
          <p className="mk-small-note">
            Original sample resource · Read it here · No signup
          </p>
        </div>
        <GuideBook />
      </section>
      <section
        className="mk-guide-principles mk-container"
        aria-label="What the guide helps you do"
      >
        <span>
          <Icon name="target" /> Find the point.
        </span>
        <span>
          <Icon name="layers" /> Shape the story.
        </span>
        <span>
          <Icon name="check" /> Make the next step clear.
        </span>
      </section>
      <section
        id="chapters"
        className="mk-section mk-guide-chapters mk-container"
      >
        <div className="mk-guide-chapter-intro">
          <Eyebrow>Inside the field guide</Eyebrow>
          <h2>
            Good questions
            <br />
            make better pages.
          </h2>
          <p className="mk-section-intro">
            A compact starting point for planning a landing page. Open a
            chapter, try the exercise, and make a note of what changes.
          </p>
          <div className="mk-guide-contents-note">
            <Icon name="layers" />
            <span>
              4 SHORT CHAPTERS
              <br />
              <small>Read at your own pace.</small>
            </span>
          </div>
        </div>
        <div className="mk-chapter-list">
          {guideChapters.map((chapter, index) => (
            <details key={chapter.title} open={index === 0}>
              <summary>
                <span>
                  <span className="mk-chapter-kicker">
                    {index === 0
                      ? "CLARITY"
                      : index === 1
                        ? "STRUCTURE"
                        : index === 2
                          ? "ACTION"
                          : "REVIEW"}
                  </span>
                  <strong>{chapter.title}</strong>
                </span>
                <Icon name="plus" />
              </summary>
              <div className="mk-chapter-content">
                <p>{chapter.text}</p>
                <span className="mk-chapter-exercise">
                  A {chapter.duration} exercise
                </span>
                <ul>
                  {chapter.takeaways.map((takeaway) => (
                    <li key={takeaway}>
                      <Icon name="check" />
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section id="checklist" className="mk-checklist-section">
        <div className="mk-container mk-checklist-inner">
          <div className="mk-checklist-art" aria-hidden="true">
            <div className="mk-checklist-sheet">
              <div>
                <Icon name="mark" />
                <span>THE LAUNCH CHECKLIST</span>
              </div>
              <strong>
                A little clarity.
                <br />
                Before you go live.
              </strong>
              {[
                "The offer is clear.",
                "The story makes sense.",
                "Every action works.",
                "The details are checked.",
              ].map((item, index) => (
                <span className="mk-paper-check" key={item}>
                  <i>{index < 2 && <Icon name="check" />}</i>
                  {item}
                </span>
              ))}
              <small>MAKE YOUR NEXT MOVE.</small>
            </div>
          </div>
          <div>
            <Eyebrow>Keep the useful part</Eyebrow>
            <h2>
              Take the checklist.
              <br />
              Put it to work.
            </h2>
            <p className="mk-section-intro">
              A plain-text checklist you can edit, print or add to your project
              notes. Use it to review the essentials before you share your page.
            </p>
            <button
              type="button"
              className="mk-button"
              onClick={download}
              aria-describedby={
                downloadError ? "guide-download-error" : undefined
              }
            >
              <Icon name="download" />
              Download the checklist
            </button>
            <p className="mk-small-note">
              TXT file · No email required · Created in your browser
            </p>
            {downloadError && (
              <p
                id="guide-download-error"
                className="mk-field-error"
                role="alert"
              >
                {downloadError}
              </p>
            )}
            {downloaded && (
              <p className="mk-resource-status" role="status">
                <Icon name="check" />
                Your checklist download has started. The file is named
                midas-launch-checklist.txt.
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="mk-guide-closing mk-container">
        <Icon name="spark" />
        <h2>
          Start with the useful question.
          <br />
          <span className="mk-dim">The design will have somewhere to go.</span>
        </h2>
        <a className="mk-text-link" href="#chapters">
          Return to the chapters
        </a>
      </section>
    </TemplateShell>
  );
}
