import { templates, type TemplateId } from "./content";
import { Icon } from "./Icons";
import { kitRoutes } from "./routes";
import { Brand, Eyebrow } from "./Shared";

function Miniature({ id }: { id: TemplateId }) {
  return (
    <div className={`mk-miniature mk-miniature-${id}`} aria-hidden="true">
      <div className="mk-mini-top">
        <span>
          <Icon name="mark" /> MIDAS
        </span>
        <i />
        <i />
        <i />
      </div>
      {id === "workspace" && (
        <div className="mk-mini-workspace">
          <div>
            <small>A CLEARER WAY TO CREATE</small>
            <strong>
              Make room
              <br />
              for your
              <br />
              <em>best work.</em>
            </strong>
            <b />
          </div>
          <div className="mk-mini-board">
            <span>Today looks clear.</span>
            <div className="mk-mini-board-row">
              <i />
              <i />
            </div>
            <div className="mk-mini-bars">
              {[35, 50, 40, 70, 60, 85, 100].map((height, index) => (
                <i key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="mk-mini-board-line" />
          </div>
        </div>
      )}
      {id === "studio" && (
        <div className="mk-mini-studio">
          <small>INDEPENDENT THINKING. CONSIDERED DESIGN.</small>
          <strong>
            Ideas with
            <br />
            <em>an edge.</em>
          </strong>
          <div className="mk-mini-diamond">
            <i />
            <i />
            <i />
          </div>
          <span>Strategy / Design / Launch</span>
        </div>
      )}
      {id === "workshop" && (
        <div className="mk-mini-workshop">
          <div>
            <small>A HANDS-ON WORKSHOP</small>
            <strong>
              IDEA
              <br />
              TO IMPACT.
            </strong>
            <span>Learn. Make. Leave with a plan.</span>
          </div>
          <div className="mk-mini-ticket">
            <small>FEB</small>
            <strong>17</strong>
            <span>
              THE BUILD
              <br />
              SESSION
            </span>
            <i />
          </div>
        </div>
      )}
      {id === "guide" && (
        <div className="mk-mini-guide">
          <div className="mk-mini-book">
            <small>
              THE MIDAS
              <br />
              FIELD GUIDE
            </small>
            <strong>
              Make
              <br />
              your next
              <br />
              move.
            </strong>
            <Icon name="spark" />
          </div>
          <div>
            <small>A PRACTICAL RESOURCE</small>
            <strong>
              Clarity
              <br />
              comes first.
            </strong>
            <span>Read. Reflect. Put it to work.</span>
            <i />
          </div>
        </div>
      )}
      {id === "launch" && (
        <div className="mk-mini-launch">
          <div className="mk-mini-orbit">
            <i />
            <i />
            <Icon name="spark" />
          </div>
          <small>A LITTLE SPACE FOR WHAT COMES NEXT</small>
          <strong>
            Less noise.
            <br />
            <em>More possibility.</em>
          </strong>
          <span>
            <i />
            <b />
          </span>
        </div>
      )}
    </div>
  );
}

export function TemplateGallery() {
  return (
    <div className="mk-root mk-gallery">
      <a className="mk-skip" href="#main-content">
        Skip to collection
      </a>
      <header className="mk-header mk-container">
        <Brand label="The collection" />
        <a className="mk-gallery-header-link" href="#collection">
          Explore the templates <Icon name="grid" />
        </a>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="mk-gallery-intro mk-container">
          <div>
            <Eyebrow>
              <span className="mk-line" /> The Midas landing collection
            </Eyebrow>
            <h1>
              First impressions.
              <br />
              <em>Lasting possibilities.</em>
            </h1>
          </div>
          <div className="mk-gallery-intro-note">
            <p>Five considered starting points for your next big thing.</p>
            <span>
              One brand. Five distinct experiences.
              <br />
              Explore every page. Try every next step.
            </span>
          </div>
        </section>
        <section
          id="collection"
          className="mk-container mk-gallery-collection"
          aria-label="Landing page templates"
        >
          <div className="mk-collection-label">
            <span>CHOOSE YOUR STARTING POINT</span>
            <span>5 TEMPLATES / DARK & GOLD</span>
          </div>
          <div className="mk-gallery-grid">
            {templates.map((template) => (
              <a
                className={`mk-gallery-card mk-gallery-card-${template.id}`}
                href={kitRoutes.template(template.id)}
                key={template.id}
              >
                <Miniature id={template.id} />
                <div className="mk-gallery-card-copy">
                  <div>
                    <span className="mk-card-category">
                      {template.category}
                    </span>
                    <h2>{template.name}</h2>
                  </div>
                  <Icon name="plus" />
                  <p>{template.description}</p>
                  <span className="mk-card-action">{template.action}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section className="mk-gallery-bottom mk-container">
          <div>
            <Icon name="mark" />
            <h2>Made to be made yours.</h2>
          </div>
          <p>
            Product, service, event, resource or next big idea.
            <br />
            Start with the story you want to tell.
          </p>
          <span>Interactive demos · No live submissions</span>
        </section>
      </main>
      <footer className="mk-footer mk-container">
        <Brand />
        <p>Landing Page Template Kit · Bounty #39</p>
        <a href="https://agentmidas.xyz/developers">
          Agent Midas developer program
        </a>
      </footer>
    </div>
  );
}
