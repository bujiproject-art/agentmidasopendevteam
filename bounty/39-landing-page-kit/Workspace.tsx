import { Dashboard } from "./Dashboard";
import { workspaceFaqs } from "./content";
import { Icon } from "./Icons";
import { Eyebrow, Faq, TemplateShell } from "./Shared";

export function WorkspaceTemplate() {
  return (
    <TemplateShell
      id="workspace"
      links={[
        { label: "The workspace", href: "#workspace-overview" },
        { label: "How it works", href: "#workflow" },
        { label: "Questions", href: "#questions" },
      ]}
      action={{ label: "Take a look inside", href: "#workspace-overview" }}
    >
      <section className="mk-workspace-hero mk-container">
        <div className="mk-workspace-copy">
          <Eyebrow>
            <span className="mk-line" /> A clearer way to create
          </Eyebrow>
          <h1>
            Make room
            <br />
            for your
            <br />
            <em>best work.</em>
          </h1>
          <p className="mk-lead">
            Bring your ideas, projects and next steps into one considered space.
            Give the work that matters a place to move.
          </p>
          <div className="mk-actions">
            <a className="mk-button" href="#workspace-overview">
              Explore the workspace
            </a>
            <a className="mk-text-link" href="#workflow">
              See how it works
            </a>
          </div>
          <p className="mk-small-note">
            Product concept · Interactive preview below
          </p>
        </div>
        <div
          className="mk-workspace-visual"
          id="workspace-preview"
          tabIndex={-1}
        >
          <div className="mk-visual-grid" aria-hidden="true" />
          <div className="mk-floating-label">
            <Icon name="spark" /> Less searching. More making.
          </div>
          <Dashboard />
          <span className="mk-visual-caption">
            A place for the next good idea.
          </span>
        </div>
      </section>
      <section
        className="mk-principle-strip mk-container"
        aria-label="Workspace principles"
      >
        <p>
          Built around
          <br />
          <strong>the way you think.</strong>
        </p>
        <span>
          <Icon name="layers" /> Everything in context
        </span>
        <span>
          <Icon name="target" /> One clear next step
        </span>
        <span>
          <Icon name="command" /> Space to stay focused
        </span>
      </section>
      <section id="workspace-overview" className="mk-section mk-container">
        <div className="mk-section-heading">
          <div>
            <Eyebrow>A little structure goes a long way</Eyebrow>
            <h2>
              The whole picture.
              <br />
              <span className="mk-dim">Without the noise.</span>
            </h2>
          </div>
          <p>
            Start with a simple view of what matters. Keep the detail nearby,
            ready when you need it.
          </p>
        </div>
        <div className="mk-workspace-features">
          <article className="mk-feature-wide">
            <div className="mk-feature-symbol">
              <Icon name="layers" />
            </div>
            <h3>Bring the pieces together.</h3>
            <p>
              A home for your brief, your ideas and the work in progress. Keep
              the context with the project.
            </p>
            <div className="mk-stack-art" aria-hidden="true">
              <span>THE IDEA</span>
              <span>THE PLAN</span>
              <span className="mk-stack-top">
                <Icon name="mark" /> THE WORK
              </span>
            </div>
          </article>
          <article>
            <Icon name="target" />
            <h3>Know what comes next.</h3>
            <p>
              Turn a broad goal into a small, visible next step. Give every task
              a clear place in the plan.
            </p>
            <div className="mk-mini-task">
              <Icon name="check" />
              <span>Define the first version</span>
            </div>
            <div className="mk-mini-task mk-mini-task-faint">
              <span className="mk-empty-circle" />
              <span>Make something to share</span>
            </div>
          </article>
          <article>
            <Icon name="spark" />
            <h3>Protect your attention.</h3>
            <p>
              Choose the view that helps you focus. Leave room for the thinking
              that makes the work better.
            </p>
            <div className="mk-focus-art" aria-hidden="true">
              <span />
              <span />
              <Icon name="spark" />
            </div>
          </article>
        </div>
      </section>
      <section id="workflow" className="mk-section mk-workflow mk-container">
        <div>
          <Eyebrow>From intention to momentum</Eyebrow>
          <h2>
            Start small.
            <br />
            Keep moving.
          </h2>
          <p className="mk-section-intro">
            A simple rhythm for the idea you want to bring to life.
          </p>
          <a href="#workspace-preview" className="mk-text-link">
            Try the dashboard tabs
          </a>
        </div>
        <ol className="mk-steps">
          <li>
            <span className="mk-step-marker">
              <Icon name="plus" />
            </span>
            <div>
              <h3>Give the idea a home.</h3>
              <p>
                Start a project with a short brief. Write down the problem and
                what a useful first version could be.
              </p>
            </div>
          </li>
          <li>
            <span className="mk-step-marker">
              <Icon name="layers" />
            </span>
            <div>
              <h3>Put the pieces in place.</h3>
              <p>
                Bring your notes and next steps together. Make the work easy to
                find and easy to understand.
              </p>
            </div>
          </li>
          <li>
            <span className="mk-step-marker">
              <Icon name="check" />
            </span>
            <div>
              <h3>Make one thing happen.</h3>
              <p>
                Choose the next task, move it forward, and return to the bigger
                picture when you need it.
              </p>
            </div>
          </li>
        </ol>
      </section>
      <Faq items={workspaceFaqs} />
      <section className="mk-final-cta mk-container">
        <Eyebrow>Your next idea starts somewhere</Eyebrow>
        <h2>Give it a little space.</h2>
        <p>Explore the developer program behind the Midas brand.</p>
        <a className="mk-button" href="https://agentmidas.xyz/developers">
          Visit the developer program
        </a>
        <span className="mk-small-note">
          Opens the official Agent Midas website.
        </span>
      </section>
    </TemplateShell>
  );
}
