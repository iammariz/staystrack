import * as React from "react";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import "../../styles/pages/dashboard.css";
import Sidebar from "../shared/sidebar";
import TopNav from "../shared/topnav";
import { MENU_ITEMS } from "../shared/menuItems";

const KPI_SUGGESTIONS = [
  {
    title: "Surface critical KPIs",
    description: "Highlight occupancy, revenue forecasts, and overdue requests to keep your team aligned.",
    action: "Plan KPIs"
  },
  {
    title: "Track operational health",
    description: "Create tiles for maintenance backlog, move-ins vs. move-outs, and resident support sentiment.",
    action: "Add health widgets"
  },
  {
    title: "Monitor finance cadence",
    description: "Show upcoming billing cycles, payment compliance, and variance from expected collections.",
    action: "Draft finance summary"
  }
];

const LAYOUT_SUGGESTIONS = [
  {
    title: "Resident spotlight",
    items: [
      "Announcements and critical alerts",
      "Residents requiring follow-up",
      "Upcoming expirations or renewals"
    ]
  },
  {
    title: "Operations queue",
    items: [
      "Pending RF approvals and escalations",
      "On-site staff schedule overview",
      "Maintenance tickets grouped by priority"
    ]
  },
  {
    title: "Leadership digest",
    items: [
      "Week-to-date revenue vs. target",
      "Expense hotspots needing review",
      "Key wins and risks for executive updates"
    ]
  }
];

export default function Dashboard({ onLogout, onNavigate }) {
  const employeeName = "Angelica Santos";
  const employeeId = "EMP-1042";

  return (
    <div className="dashboard-root">
      <Sidebar menuItems={MENU_ITEMS} activeKey="dashboard" onNavigate={onNavigate} />

      <main>
        <TopNav employeeName={employeeName} employeeId={employeeId} onLogout={onLogout} />

        <div className="dashboard-page">
          <header className="dashboard-page-header">
            <div className="dashboard-page-heading">
              <Typography variant="overline" className="dashboard-page-eyebrow">
                Dashboard
              </Typography>
              <Typography variant="h3" className="dashboard-page-title">
                Operations control center
              </Typography>
              <Typography variant="body1" className="dashboard-page-summary">
                Use this space to greet your team, recap the day, or outline the key objectives for your property operations.
              </Typography>
            </div>
            <div className="dashboard-page-actions">
              <Button variant="outlined" className="dashboard-secondary-action">
                Customize layout
              </Button>
              <Button variant="contained" className="dashboard-primary-action">
                Add widget
              </Button>
            </div>
          </header>

          <section className="dashboard-suggestion-grid" aria-label="Suggested KPI tiles">
            {KPI_SUGGESTIONS.map((item) => (
              <article key={item.title} className="dashboard-suggestion-card">
                <Typography variant="subtitle2" className="dashboard-suggestion-title">
                  {item.title}
                </Typography>
                <Typography variant="body2" className="dashboard-suggestion-description">
                  {item.description}
                </Typography>
                <Button size="small" className="dashboard-suggestion-action">
                  {item.action}
                </Button>
              </article>
            ))}
          </section>

          <section className="dashboard-layout-ideas" aria-label="Layout suggestions">
            {LAYOUT_SUGGESTIONS.map((section) => (
              <article key={section.title} className="dashboard-layout-card">
                <Typography variant="subtitle1" className="dashboard-layout-title">
                  {section.title}
                </Typography>
                <ul className="dashboard-layout-list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <footer className="dashboard-page-footer">
            <Typography variant="body2" className="dashboard-page-footer-text">
              Need a different focus? Swap these placeholders with live data widgets, announcement feeds, or workflow shortcuts tailored to your property operations.
            </Typography>
          </footer>
        </div>
      </main>
    </div>
  );
}
