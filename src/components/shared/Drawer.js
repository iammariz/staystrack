import * as React from "react";
import { Box, IconButton, Typography } from "../mui";
import { CloseRoundedIcon } from "../icons";
import "../../styles/components/drawer.css";

/**
 * Reusable Drawer Component
 * Slides in from the right side of the screen
 * 
 * Props:
 * - open: boolean - controls drawer visibility
 * - onClose: function - called when drawer should close
 * - title: string - drawer header title
 * - children: React nodes - drawer content
 * - width: string - drawer width (default: "600px")
 */
export default function Drawer({ open, onClose, title, children, width = "600px" }) {
  // Close on Escape key
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  // Prevent body scroll when drawer is open
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="drawer-backdrop" onClick={onClose} />
      
      {/* Drawer */}
      <div className="drawer" style={{ width }}>
        {/* Header */}
        <div className="drawer-header">
          <Typography variant="h6" className="drawer-title">
            {title}
          </Typography>
          <IconButton onClick={onClose} size="small" className="drawer-close">
            <CloseRoundedIcon />
          </IconButton>
        </div>

        {/* Content */}
        <div className="drawer-content">
          {children}
        </div>
      </div>
    </>
  );
}
