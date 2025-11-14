import * as React from "react";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import "../../styles/components/topnav.css";
import avatarImage from "../../images/img-avatar.jpg";

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

export default function TopNav({ employeeName, employeeId, onLogout }) {
  return (
    <div className="app-topnav">
      <div className="app-topnav-left">
        <TextField
          fullWidth
          size="small"
          placeholder="Search residents, payments, or tasks"
          className="app-topnav-search"
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon className="app-topnav-search-icon" />
              </InputAdornment>
            ),
          }}
        />
      </div>

      <div className="app-topnav-right">
        <div className="app-topnav-profile">
          <Avatar
            className="app-topnav-avatar"
            alt={employeeName}
            src={avatarImage}
          >
            {getInitials(employeeName)}
          </Avatar>
          <div className="app-topnav-info">
            <span className="app-topnav-name">Welcome Back, {employeeName}</span>
            <span className="app-topnav-id">{employeeId}</span>
          </div>
        </div>

        <div className="app-topnav-actions">
          <Button
            variant="text"
            className="app-topnav-settings"
            component="a"
            href="#admin-settings"
            startIcon={<SettingsRoundedIcon />}
          >
            Admin Settings
          </Button>
          <Button
            variant="text"
            className="app-topnav-logout"
            onClick={onLogout}
            startIcon={<LogoutRoundedIcon />}
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
