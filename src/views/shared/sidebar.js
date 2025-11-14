import * as React from "react";
import Typography from "@mui/material/Typography";

import "../../styles/components/sidebar.css";

import logoStaystrack from "../../images/logo-staystrack.svg";
import { MENU_ITEMS } from "./menuItems";

export default function Sidebar({ menuItems = MENU_ITEMS, activeKey = "dashboard", onNavigate }) {
  return (
    <aside className="app-sidebar">
      <div className="app-sidebar-brand">
        <div className="app-sidebar-brand-avatar">
          <img
            src={logoStaystrack}
            alt="StaysTrack logo"
            className="app-sidebar-brand-avatar-image"
          />
        </div>
        <div>
          <Typography variant="h6" className="app-sidebar-brand-title">
            StaysTrack
          </Typography>
        </div>
      </div>

      <nav className="app-sidebar-nav" aria-label="Primary">
        {menuItems.map((item) => {
          const ItemIcon = item.icon;
          const className = `app-sidebar-nav-item ${item.key === activeKey ? "is-active" : ""}`.trim();
          const handleClick = () => {
            if (typeof onNavigate === "function") {
              onNavigate(item);
              return;
            }

            if (item.href) {
              window.location.assign(item.href);
            }
          };

          return (
            <button key={item.key || item.label} type="button" className={className} onClick={handleClick}>
              {ItemIcon ? <ItemIcon className="app-sidebar-nav-icon" /> : null}
              <span className="app-sidebar-nav-label">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="app-sidebar-footer" />
    </aside>
  );
}
