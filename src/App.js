import React, { useState } from "react";
import Login from "./views/login/login";
import Dashboard from "./views/dashboard/dashboard";
import CondoUnits from "./views/condo-units/condoUnits";
import CondoUnitDetail from "./views/condo-units/viewCondoUnit";
import CondoPayment from "./views/condo-payment/condoPayment";
import SubmitRf from "./views/submit-rf/submitRf";
import UnderConstruction from "./views/under-construction/underConstruction";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const handleLogin = () => {
    setIsAuthenticated(true);
    setActivePage("dashboard");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActivePage("dashboard");
  };

  const handleNavigate = (item) => {
    if (!item || !item.key) {
      return;
    }

    switch (item.key) {
      case "dashboard":
      case "condo-units":
      case "condo-payment":
      case "condo-unit-detail":
      case "submit-rf":
      case "view-occupancy":
      case "stay-in-employees":
      case "stay-out-history":
      case "stay-in-history":
      case "rf-history":
      case "lock-period":
      case "expense-summary":
      case "dorm-movement":
        setActivePage(item.key);
        break;
      default:
        setActivePage("dashboard");
        break;
    }
  };

  if (isAuthenticated) {
    const sharedProps = {
      onLogout: handleLogout,
      onNavigate: handleNavigate
    };

    // Page name mapping for under construction pages
    const underConstructionPages = {
      "view-occupancy": "View Condo Occupancy",
      "stay-in-employees": "Overall Stay-in Employees",
      "stay-out-history": "Staff Stay-out History",
      "stay-in-history": "Staff Stay-in History",
      "rf-history": "Condo RF History",
      "lock-period": "Payment Lock Period Setting",
      "expense-summary": "Overall Condo Unit Expense Summary",
      "dorm-movement": "Dorm Movement"
    };

    // Check if current page is under construction
    if (underConstructionPages[activePage]) {
      return <UnderConstruction pageName={underConstructionPages[activePage]} {...sharedProps} />;
    }

    if (activePage === "condo-units") {
      return <CondoUnits {...sharedProps} />;
    }

    if (activePage === "condo-payment") {
      return <CondoPayment {...sharedProps} />;
    }

    if (activePage === "condo-unit-detail") {
      return <CondoUnitDetail {...sharedProps} />;
    }

    if (activePage === "submit-rf") {
      return <SubmitRf {...sharedProps} />;
    }

    return <Dashboard {...sharedProps} />;
  }

  return <Login onLogin={handleLogin} />;
}
