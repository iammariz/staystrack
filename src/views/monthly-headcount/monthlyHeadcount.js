import * as React from "react";
import { Box, Button, FormControl, InputLabel, MenuItem, Select, Stack } from "../../components/mui";
import { FactCheckRoundedIcon, GetAppRoundedIcon } from "../../components/icons";

import PageLayout from "../../components/shared/PageLayout";
import PageHeader from "../../components/shared/PageHeader";

import "../../styles/pages/monthlyHeadcount.css";

const YEAR_OPTIONS = [
  { value: "2025", label: "2025" },
  { value: "2024", label: "2024" },
  { value: "2023", label: "2023" }
];

const MONTH_OPTIONS = [
  { value: "01", label: "January" },
  { value: "02", label: "February" },
  { value: "03", label: "March" },
  { value: "04", label: "April" },
  { value: "05", label: "May" },
  { value: "06", label: "June" },
  { value: "07", label: "July" },
  { value: "08", label: "August" },
  { value: "09", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" }
];

const REPORT_TYPES = [
  { value: "headcount", label: "Headcount" },
  { value: "occupancy", label: "Occupancy" }
];

export default function MonthlyHeadcount({ onLogout, onNavigate }) {
  const [year, setYear] = React.useState(YEAR_OPTIONS[0].value);
  const [month, setMonth] = React.useState(MONTH_OPTIONS[0].value);
  const [reportType, setReportType] = React.useState(REPORT_TYPES[0].value);

  const handleGenerate = () => {
    // Placeholder for future integration
  };

  return (
    <PageLayout activeKey="monthly-headcount" onLogout={onLogout} onNavigate={onNavigate} className="page-content">
      <PageHeader
        icon={FactCheckRoundedIcon}
        title="Monthly Headcount"
        summary="Monitor headcount and occupancy per condo for any month."
      />

      <Box className="content-box monthly-headcount-filters">
        <Box className="monthly-headcount-filters-row">
          <FormControl size="small">
            <InputLabel>Year</InputLabel>
            <Select value={year} label="Year" onChange={(event) => setYear(event.target.value)}>
              {YEAR_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small">
            <InputLabel>Month</InputLabel>
            <Select value={month} label="Month" onChange={(event) => setMonth(event.target.value)}>
              {MONTH_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small">
            <InputLabel>Condo Report Type</InputLabel>
            <Select value={reportType} label="Condo Report Type" onChange={(event) => setReportType(event.target.value)}>
              {REPORT_TYPES.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Stack direction="row" spacing={2} className="monthly-headcount-actions">
          <Button variant="contained" startIcon={<GetAppRoundedIcon />} onClick={handleGenerate}>
            Generate
          </Button>
        </Stack>
      </Box>
    </PageLayout>
  );
}
