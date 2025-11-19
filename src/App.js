import React, { useState } from "react";
import Login from "./views/login/login";
import Dashboard from "./views/dashboard/dashboard";
import CondoUnits from "./views/condo-units/condoUnits";
import CondoPayment from "./views/condo-payment/condoPayment";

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

    if (activePage === "condo-units") {
      return <CondoUnits {...sharedProps} />;
    }

    if (activePage === "condo-payment") {
      return <CondoPayment {...sharedProps} />;
    }

    return <Dashboard {...sharedProps} />;
  }

  return <Login onLogin={handleLogin} />;
}
