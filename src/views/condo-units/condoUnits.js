import * as React from "react";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Divider from "@mui/material/Divider";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TablePagination from "@mui/material/TablePagination";
import TableContainer from "@mui/material/TableContainer";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Collapse from "@mui/material/Collapse";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import FilterAltRoundedIcon from "@mui/icons-material/FilterAltRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import GetAppRoundedIcon from "@mui/icons-material/GetAppRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import ViewWeekRoundedIcon from "@mui/icons-material/ViewWeekRounded";
import ViewHeadlineRoundedIcon from "@mui/icons-material/ViewHeadlineRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";

import "../../styles/pages/condoUnits.css";
import Sidebar from "../shared/sidebar";
import TopNav from "../shared/topnav";
import { MENU_ITEMS } from "../shared/menuItems";

const COLUMN_OPTIONS = [
  { id: "column-unit", label: "Unit", defaultChecked: true },
  { id: "column-condo", label: "Condo", defaultChecked: true },
  { id: "column-lessee", label: "Lessee", defaultChecked: true },
  { id: "column-lessor", label: "Lessor", defaultChecked: true },
  { id: "column-capacity", label: "Capacity", defaultChecked: true },
  { id: "column-staff-occupants", label: "Staff occupants", defaultChecked: true },
  { id: "column-non-staff-occupants", label: "Non-staff occupants", defaultChecked: true },
  { id: "column-total-occupants", label: "Total occupants", defaultChecked: true },
  { id: "column-occupants-history", label: "Occupants history", defaultChecked: true },
  { id: "column-rental-fee", label: "Rental fee", defaultChecked: true },
  { id: "column-payment-term", label: "Payment term", defaultChecked: true },
  { id: "column-monthly-rent", label: "Monthly rent", defaultChecked: true },
  { id: "column-allowance", label: "Allowance", defaultChecked: false },
  { id: "column-active", label: "Active", defaultChecked: true },
  { id: "column-address", label: "Address", defaultChecked: true },
  { id: "column-location", label: "Location", defaultChecked: true },
  { id: "column-room-count", label: "Room count", defaultChecked: true },
  { id: "column-security-deposit", label: "Security deposit", defaultChecked: true },
  { id: "column-security-months", label: "Security months", defaultChecked: false },
  { id: "column-security-reference", label: "Security reference number", defaultChecked: false },
  { id: "column-security-receipt", label: "Security receipt date", defaultChecked: false },
  { id: "column-rental-start", label: "Rental start date", defaultChecked: false },
  { id: "column-rental-end", label: "Rental end date", defaultChecked: false },
  { id: "column-maid-name", label: "Maid name", defaultChecked: false },
  { id: "column-maid-contact", label: "Maid contact", defaultChecked: true },
  { id: "column-unit-phone", label: "Unit phone number", defaultChecked: false },
  { id: "column-unit-leader", label: "Unit leader", defaultChecked: false },
  { id: "column-account", label: "Account no", defaultChecked: false },
  { id: "column-advance-rental", label: "Advance rental payment", defaultChecked: false },
  { id: "column-advance-remaining", label: "Advance remaining balance", defaultChecked: false },
  { id: "column-advance-months", label: "Advance months", defaultChecked: false },
  { id: "column-advance-receipt", label: "Advance receipt date", defaultChecked: false },
  { id: "column-broker-name", label: "Broker name", defaultChecked: false },
  { id: "column-broker-email", label: "Broker email", defaultChecked: false },
  { id: "column-occupants-names", label: "Occupant's names", defaultChecked: true },
  { id: "column-condo-company", label: "Condo company", defaultChecked: true },
  { id: "column-condo-reference", label: "Condo reference number", defaultChecked: false },
  { id: "column-condo-sharing", label: "Condo sharing", defaultChecked: true },
  { id: "column-parking-slot", label: "Parking slot", defaultChecked: false },
  { id: "column-furnish-type", label: "Furnish type", defaultChecked: false }
];

const FILTER_MENU_PROPS = {
  PaperProps: {
    className: "condo-units-select-menu"
  },
  MenuListProps: {
    className: "condo-units-select-menu-list"
  }
};

const FILTERS = [
  {
    id: "filter-condo",
    label: "Condo",
    defaultValue: "all",
    options: [
      { value: "all", label: "All condos" },
      { value: "oriental", label: "Oriental KH" },
      { value: "141", label: "141 Apartment" }
    ]
  },
  {
    id: "filter-lessor",
    label: "Lessor",
    defaultValue: "all",
    options: [
      { value: "all", label: "All lessors" },
      { value: "jk", label: "JK" },
      { value: "141", label: "141" }
    ]
  },
  {
    id: "filter-condo-unit",
    label: "Condo Unit",
    defaultValue: "all",
    options: [
      { value: "all", label: "All units" },
      { value: "1a", label: "Tower 1 - A" },
      { value: "2b", label: "Tower 2 - B" }
    ]
  },
  {
    id: "filter-lessee",
    label: "Lessee",
    defaultValue: "all",
    options: [
      { value: "all", label: "All lessees" },
      { value: "corporate", label: "Corporate" },
      { value: "individual", label: "Individual" }
    ]
  },
  {
    id: "filter-payment-term",
    label: "Payment Term",
    defaultValue: "all",
    options: [
      { value: "all", label: "All terms" },
      { value: "monthly", label: "Monthly" },
      { value: "quarterly", label: "Quarterly" },
      { value: "semi-annual", label: "Semi-annual" }
    ]
  },
  {
    id: "filter-condo-company",
    label: "Condo Company",
    defaultValue: "none",
    options: [
      { value: "none", label: "None selected" },
      { value: "north", label: "North Holdings" },
      { value: "south", label: "South Estates" }
    ]
  },
  {
    id: "filter-active",
    label: "Active",
    defaultValue: "all",
    options: [
      { value: "all", label: "All" },
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" }
    ]
  },
  {
    id: "filter-condo-sharing",
    label: "Condo Sharing",
    defaultValue: "all",
    options: [
      { value: "all", label: "All" },
      { value: "allowed", label: "Allowed" },
      { value: "not-allowed", label: "Not allowed" }
    ]
  },
  {
    id: "filter-assigned",
    label: "Assigned",
    defaultValue: "all",
    options: [
      { value: "all", label: "All" },
      { value: "assigned", label: "Assigned" },
      { value: "unassigned", label: "Unassigned" }
    ]
  },
  {
    id: "filter-allowance",
    label: "Allowance",
    defaultValue: "all",
    options: [
      { value: "all", label: "All" },
      { value: "with", label: "With allowance" },
      { value: "without", label: "Without allowance" }
    ]
  }
];

const STATUS_COLOR = {
  Active: "success",
  Reserved: "primary",
  Vacant: "default"
};

export default function CondoUnits({ onLogout, onNavigate }) {
  const employeeName = "Angelica Santos";
  const employeeId = "EMP-1042";
  const [columnSelectionOpen, setColumnSelectionOpen] = React.useState(false);
  const [density, setDensity] = React.useState("comfortable");

  const handleDensityChange = (_, next) => {
    if (next !== null) {
      setDensity(next);
    }
  };


  return (
    <div className="dashboard-root">
      <Sidebar menuItems={MENU_ITEMS} activeKey="condo-units" onNavigate={onNavigate} />

      <main>
        <TopNav employeeName={employeeName} employeeId={employeeId} onLogout={onLogout} />

        <div className="condo-units-page">
          <header className="condo-units-header">
            <div className="condo-units-heading">
              <div className="condo-units-heading-icon">
                <ApartmentRoundedIcon fontSize="inherit" />
              </div>
              <div className="condo-units-heading-content">
                <Typography variant="h5" className="condo-units-title">
                  Condo Units
                </Typography>

                <Typography variant="body1" className="condo-units-summary">
                  Monitor inventory, leasing, and occupancy trends for every property.
                </Typography>
              </div>
            </div>
            <Stack direction="row" spacing={1} flexWrap="wrap" className="condo-units-header-actions">
              <Button variant="outlined" startIcon={<GetAppRoundedIcon />} className="condo-units-export">
                Export
              </Button>
              <Button variant="outlined" startIcon={<RestartAltRoundedIcon />} className="condo-units-reset">
                Reset filters
              </Button>
              <Button variant="contained" startIcon={<AddRoundedIcon />} className="condo-units-add">
                Add condo unit
              </Button>
            </Stack>
          </header>

          <Paper elevation={0} className="condo-units-toolbar" aria-label="Unit search and filters">
            <Box className="condo-units-filter-grid">
              {FILTERS.map(({ id, label, defaultValue, options }) => (
                <FormControl key={id} fullWidth size="small" className="condo-units-select">
                  <InputLabel id={id}>{label}</InputLabel>
                  <Select labelId={id} label={label} defaultValue={defaultValue} MenuProps={FILTER_MENU_PROPS}>
                    {options.map(({ value, label: optionLabel }) => (
                      <MenuItem key={value} value={value}>
                        {optionLabel}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              ))}
            </Box>

            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
              <Button
                variant="text"
                className="condo-units-toggle-columns"
                onClick={() => setColumnSelectionOpen((prev) => !prev)}
                endIcon={columnSelectionOpen ? <ExpandLessRoundedIcon /> : <ExpandMoreRoundedIcon />}
              >
                Column selection
              </Button>
            </Stack>

            <Collapse in={columnSelectionOpen} className="condo-units-columns">
              <Box className="condo-units-columns-grid">
                {COLUMN_OPTIONS.map(({ id, label, defaultChecked }) => (
                  <FormControlLabel
                    key={id}
                    control={<Checkbox defaultChecked={defaultChecked} color="primary" />}
                    label={label}
                  />
                ))}
              </Box>
            </Collapse>
          </Paper>

          <Paper elevation={0} className="condo-units-table-card" aria-label="Units table">
            <TableContainer className={`condo-units-table-wrapper condo-units-table-wrapper--${density}`}>
              <Table size={density === "compact" ? "small" : "medium"} sx={{ minWidth: 1400 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>Unit</TableCell>
                    <TableCell>Condo</TableCell>
                    <TableCell>Lessee</TableCell>
                    <TableCell>Lessor</TableCell>
                    <TableCell>Capacity</TableCell>
                    <TableCell>Staff occupants</TableCell>
                    <TableCell>Non-staff Occupants</TableCell>
                    <TableCell>Total Occupants</TableCell>
                    <TableCell>Occupants history</TableCell>
                    <TableCell>Rental fee</TableCell>
                    <TableCell>Payment term</TableCell>
                    <TableCell>Monthly rent</TableCell>
                    <TableCell>Active</TableCell>
                    <TableCell>Location</TableCell>
                    <TableCell>Room Count</TableCell>
                    <TableCell>Occupant's names</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                <TableRow hover>
                    <TableCell>1003 Oriental KH</TableCell>
                    <TableCell>Oriental KH</TableCell>
                    <TableCell>JK</TableCell>
                    <TableCell>O</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">0</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>View</TableCell>
                    <TableCell align="right">USD 3,600.00</TableCell>
                    <TableCell align="right">6 months</TableCell>
                    <TableCell align="right">USD 600.00</TableCell>
                    <TableCell> <Chip
                        size="small"
                        label="Yes"
                        color={STATUS_COLOR.Active || "default"}
                        className="condo-units-status-chip"
                      /></TableCell>
                    <TableCell>Cambodia</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell>
                      (ID120) Handoyo, Caspo Inc, Operations Management, RB, Euro, Operations Analyst, Indonesian
                    </TableCell>
                  </TableRow>
                  <TableRow hover>
                    <TableCell>1003 Oriental KH</TableCell>
                    <TableCell>Oriental KH</TableCell>
                    <TableCell>JK</TableCell>
                    <TableCell>O</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">0</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>View</TableCell>
                    <TableCell align="right">USD 3,600.00</TableCell>
                    <TableCell align="right">6 months</TableCell>
                    <TableCell align="right">USD 600.00</TableCell>
                    <TableCell> <Chip
                        size="small"
                        label="Yes"
                        color={STATUS_COLOR.Active || "default"}
                        className="condo-units-status-chip"
                      /></TableCell>
                    <TableCell>Cambodia</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell>
                      (ID120) Handoyo, Caspo Inc, Operations Management, RB, Euro, Operations Analyst, Indonesian
                    </TableCell>
                  </TableRow>
                  <TableRow hover>
                    <TableCell>1003 Oriental KH</TableCell>
                    <TableCell>Oriental KH</TableCell>
                    <TableCell>JK</TableCell>
                    <TableCell>O</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">0</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>View</TableCell>
                    <TableCell align="right">USD 3,600.00</TableCell>
                    <TableCell align="right">6 months</TableCell>
                    <TableCell align="right">USD 600.00</TableCell>
                    <TableCell> <Chip
                        size="small"
                        label="Yes"
                        color={STATUS_COLOR.Active || "default"}
                        className="condo-units-status-chip"
                      /></TableCell>
                    <TableCell>Cambodia</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell>
                      (ID120) Handoyo, Caspo Inc, Operations Management, RB, Euro, Operations Analyst, Indonesian
                    </TableCell>
                  </TableRow>
                  <TableRow hover>
                    <TableCell>1003 Oriental KH</TableCell>
                    <TableCell>Oriental KH</TableCell>
                    <TableCell>JK</TableCell>
                    <TableCell>O</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">0</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>View</TableCell>
                    <TableCell align="right">USD 3,600.00</TableCell>
                    <TableCell align="right">6 months</TableCell>
                    <TableCell align="right">USD 600.00</TableCell>
                    <TableCell> <Chip
                        size="small"
                        label="Yes"
                        color={STATUS_COLOR.Active || "default"}
                        className="condo-units-status-chip"
                      /></TableCell>
                    <TableCell>Cambodia</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell>
                      (ID120) Handoyo, Caspo Inc, Operations Management, RB, Euro, Operations Analyst, Indonesian
                    </TableCell>
                  </TableRow>
                  <TableRow hover>
                    <TableCell>1003 Oriental KH</TableCell>
                    <TableCell>Oriental KH</TableCell>
                    <TableCell>JK</TableCell>
                    <TableCell>O</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">0</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>View</TableCell>
                    <TableCell align="right">USD 3,600.00</TableCell>
                    <TableCell align="right">6 months</TableCell>
                    <TableCell align="right">USD 600.00</TableCell>
                    <TableCell> <Chip
                        size="small"
                        label="Yes"
                        color={STATUS_COLOR.Active || "default"}
                        className="condo-units-status-chip"
                      /></TableCell>
                    <TableCell>Cambodia</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell>
                      (ID120) Handoyo, Caspo Inc, Operations Management, RB, Euro, Operations Analyst, Indonesian
                    </TableCell>
                  </TableRow>
                  <TableRow hover>
                    <TableCell>1003 Oriental KH</TableCell>
                    <TableCell>Oriental KH</TableCell>
                    <TableCell>JK</TableCell>
                    <TableCell>O</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">0</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>View</TableCell>
                    <TableCell align="right">USD 3,600.00</TableCell>
                    <TableCell align="right">6 months</TableCell>
                    <TableCell align="right">USD 600.00</TableCell>
                    <TableCell> <Chip
                        size="small"
                        label="Yes"
                        color={STATUS_COLOR.Active || "default"}
                        className="condo-units-status-chip"
                      /></TableCell>
                    <TableCell>Cambodia</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell>
                      (ID120) Handoyo, Caspo Inc, Operations Management, RB, Euro, Operations Analyst, Indonesian
                    </TableCell>
                  </TableRow>
                  <TableRow hover>
                    <TableCell>1003 Oriental KH</TableCell>
                    <TableCell>Oriental KH</TableCell>
                    <TableCell>JK</TableCell>
                    <TableCell>O</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell align="right">0</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>View</TableCell>
                    <TableCell align="right">USD 3,600.00</TableCell>
                    <TableCell align="right">6 months</TableCell>
                    <TableCell align="right">USD 600.00</TableCell>
                    <TableCell> <Chip
                        size="small"
                        label="Yes"
                        color={STATUS_COLOR.Active || "default"}
                        className="condo-units-status-chip"
                      /></TableCell>
                    <TableCell>Cambodia</TableCell>
                    <TableCell align="right">1</TableCell>
                    <TableCell>
                      (ID120) Handoyo, Caspo Inc, Operations Management, RB, Euro, Operations Analyst, Indonesian
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>

            <div className="condo-units-pagination">
              <TablePagination
                component="div"
                count={4}
                page={0}
                rowsPerPage={10}
                rowsPerPageOptions={[10, 20, 30]}
              />
            </div>
          </Paper>
        </div>
      </main>
    </div>
  );
}
