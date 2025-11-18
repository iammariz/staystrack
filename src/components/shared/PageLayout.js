import * as React from "react";
import Sidebar from "./Sidebar";
import TopNav from "./TopNav";
import { MENU_ITEMS } from "./menuItems";

export default function PageLayout({ 
  activeKey, 
  employeeName = "Angelica Santos", 
  employeeId = "EMP-1042",
  onLogout, 
  onNavigate,
  children,
  className = ""
}) {
  return (
    <div className="dashboard-root">
      <Sidebar menuItems={MENU_ITEMS} activeKey={activeKey} onNavigate={onNavigate} />

      <main>
        <TopNav employeeName={employeeName} employeeId={employeeId} onLogout={onLogout} />
        
        <div className={className}>
          {children}
        </div>
      </main>
    </div>
  );
}
