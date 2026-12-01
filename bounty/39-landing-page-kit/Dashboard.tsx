"use client";

import { useId, useState } from "react";
import { Icon } from "./Icons";

export function Dashboard() {
  const [tab, setTab] = useState<"overview" | "activity">("overview");
  const id = useId();
  return (
    <div className="mk-dashboard">
      <div className="mk-dashboard-top">
        <span className="mk-mini-brand">
          <Icon name="mark" /> Midas workspace
        </span>
        <span className="mk-demo-tag">DEMO</span>
      </div>
      <div className="mk-dashboard-body">
        <div className="mk-dashboard-sidebar" aria-hidden="true">
          <span className="mk-sidebar-icon mk-active">
            <Icon name="grid" />
          </span>
          <span className="mk-sidebar-icon">
            <Icon name="layers" />
          </span>
          <span className="mk-sidebar-icon">
            <Icon name="message" />
          </span>
          <span className="mk-sidebar-bottom">M</span>
        </div>
        <div className="mk-dashboard-main">
          <div className="mk-dashboard-heading">
            <div>
              <span className="mk-subtle">YOUR SPACE, IN FOCUS</span>
              <h3>Today looks clear.</h3>
            </div>
            <span className="mk-avatar" aria-label="Example user">
              JD
            </span>
          </div>
          <div
            className="mk-dashboard-tabs"
            role="tablist"
            aria-label="Dashboard preview"
          >
            <button
              type="button"
              id={`${id}-overview`}
              role="tab"
              aria-selected={tab === "overview"}
              aria-controls={`${id}-panel`}
              tabIndex={tab === "overview" ? 0 : -1}
              onClick={() => setTab("overview")}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  setTab("activity");
                  document.getElementById(`${id}-activity`)?.focus();
                }
              }}
            >
              Overview
            </button>
            <button
              type="button"
              id={`${id}-activity`}
              role="tab"
              aria-selected={tab === "activity"}
              aria-controls={`${id}-panel`}
              tabIndex={tab === "activity" ? 0 : -1}
              onClick={() => setTab("activity")}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  setTab("overview");
                  document.getElementById(`${id}-overview`)?.focus();
                }
              }}
            >
              Activity
            </button>
          </div>
          <div
            id={`${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-${tab}`}
            tabIndex={0}
          >
            {tab === "overview" ? (
              <>
                <div className="mk-dashboard-stats">
                  <div>
                    <span>Open projects</span>
                    <strong>03</strong>
                    <small>Sample workspace</small>
                  </div>
                  <div>
                    <span>This week</span>
                    <strong>
                      08<span> tasks</span>
                    </strong>
                    <small>Illustrative progress</small>
                  </div>
                </div>
                <div className="mk-chart">
                  <div>
                    <span>Project momentum</span>
                    <span className="mk-gold">This week</span>
                  </div>
                  <div
                    className="mk-chart-bars"
                    role="img"
                    aria-label="Illustrative weekly progress chart"
                  >
                    <span style={{ height: "32%" }} />
                    <span style={{ height: "51%" }} />
                    <span style={{ height: "42%" }} />
                    <span style={{ height: "68%" }} />
                    <span style={{ height: "58%" }} />
                    <span style={{ height: "83%" }} />
                    <span style={{ height: "100%" }} />
                  </div>
                  <div className="mk-chart-days" aria-hidden="true">
                    <span>M</span>
                    <span>T</span>
                    <span>W</span>
                    <span>T</span>
                    <span>F</span>
                    <span>S</span>
                    <span>S</span>
                  </div>
                </div>
                <div className="mk-task-row">
                  <span className="mk-task-check">
                    <Icon name="check" />
                  </span>
                  <span>Shape the first version</span>
                  <span className="mk-task-status">Ready</span>
                </div>
              </>
            ) : (
              <div className="mk-activity">
                <p className="mk-subtle">EXAMPLE ACTIVITY</p>
                {[
                  {
                    title: "Launch brief updated",
                    time: "Today · 10:30",
                    icon: "layers" as const,
                  },
                  {
                    title: "First screen ready for review",
                    time: "Today · 09:15",
                    icon: "check" as const,
                  },
                  {
                    title: "New idea added to the workspace",
                    time: "Yesterday · 16:40",
                    icon: "spark" as const,
                  },
                ].map((item) => (
                  <div className="mk-activity-item" key={item.title}>
                    <span>
                      <Icon name={item.icon} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.time}</small>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="mk-dashboard-note">
        <span className="mk-gold-dot" />A little structure. A lot more space to
        think.
      </div>
    </div>
  );
}
