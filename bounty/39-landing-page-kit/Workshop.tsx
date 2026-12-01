"use client";

import { useState, type FormEvent } from "react";
import { workshopSessions, type WorkshopSession } from "./content";
import { Icon } from "./Icons";
import { emailIsValid, Eyebrow, FieldError, TemplateShell } from "./Shared";

interface Reservation {
  name: string;
  session: WorkshopSession;
  seats: string;
}
interface ReservationErrors {
  name?: string;
  email?: string;
}

export function WorkshopTemplate() {
  const [selectedId, setSelectedId] = useState(workshopSessions[0].id);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const selected =
    workshopSessions.find((session) => session.id === selectedId) ??
    workshopSessions[0];
  function reserve(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const nextErrors: ReservationErrors = {};
    if (name.length < 2)
      nextErrors.name = "Enter your name using at least 2 characters.";
    if (!emailIsValid(email))
      nextErrors.email = "Enter a complete email, like alex@example.com.";
    setErrors(nextErrors);
    setReservation(null);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      const field = form.elements.namedItem(firstError);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    setReservation({
      name,
      session: selected,
      seats: String(data.get("seats") ?? "1"),
    });
  }
  return (
    <TemplateShell
      id="workshop"
      links={[
        { label: "The session", href: "#session" },
        { label: "The agenda", href: "#agenda" },
        { label: "Your guides", href: "#guides" },
      ]}
      action={{ label: "Choose your session", href: "#reserve" }}
    >
      <section className="mk-workshop-hero mk-container">
        <div className="mk-workshop-hero-main">
          <Eyebrow>
            <span className="mk-line" /> The Midas build session
          </Eyebrow>
          <h1>
            IDEA
            <br />
            TO <em>IMPACT.</em>
          </h1>
          <p className="mk-lead">
            One idea. A fresh perspective. A first version.
            <br />A hands-on workshop for people ready to make a start.
          </p>
          <div className="mk-actions">
            <a className="mk-button" href="#reserve">
              Choose your session
            </a>
            <span className="mk-workshop-duration">
              <Icon name="clock" /> 90 minutes · Online
            </span>
          </div>
          <p className="mk-small-note">
            Illustrative event concept · Sample dates and program
          </p>
        </div>
        <div className="mk-event-poster">
          <div className="mk-poster-top">
            <Icon name="mark" />
            <span>
              THE BUILD
              <br />
              SESSION
            </span>
          </div>
          <div className="mk-poster-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
            <Icon name="spark" />
          </div>
          <div className="mk-poster-date">
            <span>FEBRUARY</span>
            <strong>17 / 19</strong>
            <span>2027 · ONLINE · UTC</span>
          </div>
          <div className="mk-poster-bottom">
            <span>
              BRING AN IDEA.
              <br />
              LEAVE WITH A DIRECTION.
            </span>
            <div className="mk-barcode" aria-hidden="true" />
          </div>
          <span className="mk-poster-demo">ILLUSTRATIVE SCHEDULE</span>
        </div>
      </section>
      <section id="session" className="mk-event-intro mk-container">
        <div>
          <Eyebrow>Less watching. More making.</Eyebrow>
          <h2>
            Bring the idea
            <br />
            you keep thinking about.
          </h2>
        </div>
        <div>
          <p>
            This sample workshop takes a loose idea through a clear problem, a
            focused offer and a first screen. The aim is a useful starting point
            you can keep working on.
          </p>
          <ul className="mk-check-list">
            <li>
              <Icon name="check" /> A short, focused project brief
            </li>
            <li>
              <Icon name="check" /> A rough layout with a clear next step
            </li>
            <li>
              <Icon name="check" /> A practical plan for the next version
            </li>
          </ul>
        </div>
      </section>
      <section
        id="agenda"
        className="mk-section mk-container mk-agenda-section"
      >
        <div>
          <Eyebrow>The shape of the session</Eyebrow>
          <h2>
            A little input.
            <br />A lot of making.
          </h2>
          <p className="mk-section-intro">
            A sample 90-minute agenda, designed to turn a conversation into
            something concrete.
          </p>
          <span className="mk-agenda-label">
            <Icon name="clock" /> {selected.time}
          </span>
        </div>
        <ol className="mk-agenda">
          {[
            {
              time: "00–15",
              title: "Find the useful question.",
              text: "Define who the idea is for and the problem it should solve.",
              format: "DISCUSS",
            },
            {
              time: "15–40",
              title: "Give the idea a shape.",
              text: "Write a clear offer and sketch a simple page structure.",
              format: "MAKE",
            },
            {
              time: "40–70",
              title: "Build the first version.",
              text: "Turn the structure into a screen with one clear action.",
              format: "BUILD",
            },
            {
              time: "70–90",
              title: "Share. Reflect. Plan.",
              text: "Review the work and choose the next thing to improve.",
              format: "REFLECT",
            },
          ].map((item) => (
            <li key={item.time}>
              <span className="mk-agenda-time">
                {item.time}
                <small>MIN</small>
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <span className="mk-agenda-format">{item.format}</span>
            </li>
          ))}
        </ol>
      </section>
      <section id="guides" className="mk-guides-section mk-container">
        <div className="mk-section-heading">
          <div>
            <Eyebrow>Two ways of seeing the work</Eyebrow>
            <h2>
              A conversation
              <br />
              between craft and clarity.
            </h2>
          </div>
          <p>
            Illustrative facilitator roles for the sample program. These are not
            announced speakers.
          </p>
        </div>
        <div className="mk-guides-grid">
          <article>
            <div
              className="mk-guide-avatar mk-guide-avatar-builder"
              aria-hidden="true"
            >
              <Icon name="layers" />
              <span />
              <span />
            </div>
            <div>
              <span className="mk-card-category">SAMPLE FACILITATOR ROLE</span>
              <h3>The builder</h3>
              <p>
                Brings a practical perspective on turning the first sketch into
                an experience people can try.
              </p>
            </div>
          </article>
          <article>
            <div
              className="mk-guide-avatar mk-guide-avatar-strategist"
              aria-hidden="true"
            >
              <Icon name="target" />
              <span />
              <span />
            </div>
            <div>
              <span className="mk-card-category">SAMPLE FACILITATOR ROLE</span>
              <h3>The strategist</h3>
              <p>
                Helps find the clear story, useful problem and next step
                underneath a promising idea.
              </p>
            </div>
          </article>
        </div>
      </section>
      <section
        id="reserve"
        className="mk-section mk-reserve-section mk-container"
      >
        <div>
          <Eyebrow>Make a little time for your idea</Eyebrow>
          <h2>
            Your next step
            <br />
            starts here.
          </h2>
          <p className="mk-section-intro">
            Choose a sample session and try the reservation flow. This is an
            interactive template preview.
          </p>
          <p className="mk-reservation-disclaimer">
            No real event is scheduled through this page. No seat is booked, no
            email is sent and no payment is collected.
          </p>
        </div>
        <div className="mk-reservation-card">
          <form
            onSubmit={reserve}
            noValidate
            onChange={(event) => {
              const field = event.target;
              if (field instanceof HTMLInputElement) {
                const name = field.name;
                if (name === "name" || name === "email") {
                  setErrors((current) => {
                    const next = { ...current };
                    delete next[name];
                    return next;
                  });
                }
              }
              setReservation(null);
            }}
          >
            <fieldset className="mk-session-picker">
              <legend>Choose a sample session</legend>
              {workshopSessions.map((session) => (
                <label
                  key={session.id}
                  className={
                    session.id === selectedId ? "mk-session-selected" : ""
                  }
                >
                  <input
                    type="radio"
                    name="session"
                    value={session.id}
                    checked={session.id === selectedId}
                    onChange={() => {
                      setSelectedId(session.id);
                      setReservation(null);
                    }}
                  />
                  <span className="mk-session-date">{session.shortDate}</span>
                  <span>
                    <strong>{session.date.split(",")[0]}</strong>
                    <small>{session.time}</small>
                  </span>
                </label>
              ))}
            </fieldset>
            <p className="mk-field-hint">
              Sample dates · 2027 · All times in UTC
            </p>
            <div className="mk-field">
              <label htmlFor="workshop-name">Your name</label>
              <input
                id="workshop-name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
                placeholder="Alex Taylor"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "workshop-name-error" : undefined
                }
              />
              <FieldError id="workshop-name-error">{errors.name}</FieldError>
            </div>
            <div className="mk-field">
              <label htmlFor="workshop-email">Email address</label>
              <input
                id="workshop-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="alex@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "workshop-email-error" : undefined
                }
              />
              <FieldError id="workshop-email-error">{errors.email}</FieldError>
            </div>
            <div className="mk-field">
              <label htmlFor="workshop-seats">Seats to preview</label>
              <div className="mk-field-select">
                <select id="workshop-seats" name="seats" defaultValue="1">
                  <option value="1">1 seat</option>
                  <option value="2">2 seats</option>
                  <option value="3">3 seats</option>
                  <option value="4">4 seats</option>
                </select>
                <Icon name="chevron" />
              </div>
            </div>
            {Object.keys(errors).length > 0 && (
              <p role="alert" className="mk-field-error">
                Check your name and email before continuing.
              </p>
            )}
            <button type="submit" className="mk-button mk-form-submit">
              Preview my reservation
            </button>
            <p className="mk-form-note">
              Local demo only. Your information stays in this page.
            </p>
            {reservation && (
              <div className="mk-form-result">
                <div role="status">
                  <Icon name="check" />
                  <h3>Reservation preview ready.</h3>
                </div>
                <p>
                  {reservation.name}, this would request {reservation.seats}{" "}
                  {reservation.seats === "1" ? "seat" : "seats"} for{" "}
                  <strong>{reservation.session.date}</strong>,{" "}
                  {reservation.session.time}.
                </p>
                <p>
                  <strong>No real booking was made.</strong> This confirmation
                  exists only in this page.
                </p>
              </div>
            )}
          </form>
        </div>
      </section>
    </TemplateShell>
  );
}
