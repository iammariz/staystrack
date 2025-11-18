import * as React from "react";
import { Typography, IconButton, Tooltip } from "../mui";
import { CloseRoundedIcon, KeyboardDoubleArrowLeftRoundedIcon, KeyboardDoubleArrowRightRoundedIcon } from "../icons";

import "../../styles/components/sidebar.css";
import "../../styles/components/tooltip.css";

import logoStaystrack from "../../images/logo-staystrack.svg";
import { MENU_ITEMS } from "./menuItems";

export default function Sidebar({ menuItems = MENU_ITEMS, activeKey = "dashboard", onNavigate, isOpen = false, onClose, isCollapsed = false, onToggleCollapse }) {
  return (
    <>
      {isOpen && <div className="app-sidebar-overlay" onClick={onClose} />}
      <aside className={`app-sidebar ${isOpen ? 'is-open' : ''} ${isCollapsed ? 'is-collapsed' : ''}`}>
      <div className="app-sidebar-header">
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
        <IconButton 
          className="app-sidebar-toggle"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <KeyboardDoubleArrowRightRoundedIcon /> : <KeyboardDoubleArrowLeftRoundedIcon />}
        </IconButton>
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

          const buttonContent = (
            <button key={item.key || item.label} type="button" className={className} onClick={handleClick}>
              {ItemIcon ? <ItemIcon className="app-sidebar-nav-icon" /> : null}
              <span className="app-sidebar-nav-label">{item.label}</span>
            </button>
          );

          return isCollapsed ? (
            <Tooltip 
              key={item.key || item.label}
              title={item.label} 
              placement="right"
              arrow
            >
              {buttonContent}
            </Tooltip>
          ) : buttonContent;
        })}
      </nav>

      <div className="app-sidebar-footer" />
    </aside>
    </>
  );
}
