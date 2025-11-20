import * as React from "react";
import {
  Typography, Button, Chip, TextField,
  FormControl, InputLabel, Select, MenuItem,
  Table, TableBody, TableCell, TableHead, TableRow, TableContainer,
  Checkbox, Box, Stack, Tabs, Tab, IconButton
} from "../../components/mui";
import {
  SearchRoundedIcon, FilterAltRoundedIcon, RestartAltRoundedIcon,
  GetAppRoundedIcon, CreditScoreRoundedIcon, AssignmentTurnedInRoundedIcon,
  ExpandMoreRoundedIcon, CheckCircleRoundedIcon, CancelRoundedIcon
} from "../../components/icons";

import "../../styles/main.css";
import "../../styles/pages/condoPayment.css";
import PageLayout from "../../components/shared/PageLayout";
import PageHeader from "../../components/shared/PageHeader";
import DataTableCard from "../../components/shared/DataTableCard";
import PaymentDetailsDrawer from "./PaymentDetailsDrawer";

// Hardcoded data - Backend developer will replace with API calls
const TABS = [
  { value: "rental", label: "Rental" },
  { value: "misc-expenses", label: "Misc Expenses" },
  { value: "utilities", label: "Utilities" },
  { value: "security-deposit", label: "Security Deposit" },
  { value: "allowance", label: "Allowance" }
];

const FILTER_OPTIONS = {
  condo: [
    { value: "all", label: "All" },
    { value: "oriental", label: "Oriental KH" },
    { value: "141", label: "141 Apartment" }
  ],
  condoUnit: [
    { value: "all", label: "All" }
  ],
  lessee: [
    { value: "all", label: "All" }
  ],
  lessor: [
    { value: "all", label: "All" }
  ],
  active: [
    { value: "all", label: "All" },
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" }
  ],
  paid: [
    { value: "all", label: "All" },
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" }
  ],
  checkReleased: [
    { value: "all", label: "All" },
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" }
  ]
};

// Hardcoded payment data
const PAYMENT_DATA = [
  {
    id: 1,
    action: "Edit Payment",
    unit: "1024 Jazz Residences",
    contact: "Simon La'O",
    lessee: "Lessee",
    contract: "Monthly Rent",
    amountDue: "PHP 96,000.00",
    period: "Jan 26 - Feb 27 2022",
    monthlyPayment: "PHP 1,540,000.00",
    checkRelease: "Amount Due",
    status: "success" // green
  },
  {
    id: 2,
    action: "Add Payment",
    unit: "22 Ziper Street",
    contact: "Simon La'O",
    lessee: "Lessee",
    contract: "Monthly Rent",
    amountDue: "PHP 96,000.00",
    period: "Jan 01 - Jun 30 2022",
    monthlyPayment: "PHP 45,000.00",
    checkRelease: "Amount Due",
    status: "error" // red
  }
];

/**
 * Condo Payment Page Component
 * UI/Layout only - Backend developer will add:
 * - API calls for fetching payment data
 * - Tab switching functionality
 * - Filter functionality
 * - Search functionality
 * - Pagination logic
 * - Assign to RF functionality
 * - Export functionality
 * - Payment status updates
 */
export default function CondoPayment({ onLogout, onNavigate }) {
  // Hardcoded data - Backend developer will replace with state management
  const activeTab = "rental";
  const assignToRF = "12028";

  // Expandable row state - Backend developer will add proper state management
  const [expandedRow, setExpandedRow] = React.useState(null);

  const handleToggleRow = (rowId) => {
    setExpandedRow(expandedRow === rowId ? null : rowId);
  };

  return (
    <PageLayout activeKey="condo-payment" onLogout={onLogout} onNavigate={onNavigate} className="page-content">
      <PageHeader
        icon={CreditScoreRoundedIcon}
        title="Condo Payment"
        summary="Track and manage all condo-related payments including rent, utilities, and expenses."
        actions={
          <>
            <Button variant="outlined" startIcon={<RestartAltRoundedIcon />}>
              Reset filters
            </Button>
            <Button variant="contained" startIcon={<GetAppRoundedIcon />}>
              Export
            </Button>
          </>
        }
      />

      {/* Tabs */}
      <Box className="tabs-container">
        <Tabs value={activeTab}>
          {TABS.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              label={tab.label}
            />
          ))}
        </Tabs>
      </Box>

      {/* Filters */}
      <Box className="content-box condo-payment-filters">
        <Box className="condo-payment-filters-row">
          {/* Row 1 */}
          <FormControl size="small" className="condo-payment-filter">
            <InputLabel>Condo</InputLabel>
            <Select defaultValue="all" label="Condo">
              {FILTER_OPTIONS.condo.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" className="condo-payment-filter">
            <InputLabel>Condo Unit</InputLabel>
            <Select defaultValue="all" label="Condo Unit">
              {FILTER_OPTIONS.condoUnit.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" className="condo-payment-filter">
            <InputLabel>Lessee</InputLabel>
            <Select defaultValue="all" label="Lessee">
              {FILTER_OPTIONS.lessee.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" className="condo-payment-filter">
            <InputLabel>Lessor</InputLabel>
            <Select defaultValue="all" label="Lessor">
              {FILTER_OPTIONS.lessor.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" className="condo-payment-filter">
            <InputLabel>Active</InputLabel>
            <Select defaultValue="all" label="Active">
              {FILTER_OPTIONS.active.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box className="condo-payment-filters-row">
          {/* Row 2 */}
          <TextField
            type="month"
            label="Contract Date"
            size="small"
            className="condo-payment-filter"
            InputLabelProps={{ shrink: true }}
            placeholder="YYYY-MM"
          />

          <TextField
            type="month"
            label="Acct Entry Date"
            size="small"
            className="condo-payment-filter"
            InputLabelProps={{ shrink: true }}
            placeholder="YYYY-MM"
          />

          <FormControl size="small" className="condo-payment-filter">
            <InputLabel>Paid</InputLabel>
            <Select defaultValue="all" label="Paid">
              {FILTER_OPTIONS.paid.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" className="condo-payment-filter">
            <InputLabel>Check Released</InputLabel>
            <Select defaultValue="all" label="Check Released">
              {FILTER_OPTIONS.checkReleased.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Check Status and Assign to RF */}
        <Stack direction="row" spacing={2} alignItems="center" className="condo-payment-assign-row">
          <Button 
            variant="outlined" 
            size="small" 
            sx={{ 
              color: '#4caf50',
              borderColor: '#4caf50',
              '&:hover': {
                borderColor: '#45a049',
                backgroundColor: 'rgba(76, 175, 80, 0.08)'
              },
              '& .MuiButton-startIcon': {
                color: '#4caf50'
              }
            }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 20, mr: 1, color: '#4caf50' }} />
            Set Check as Released
          </Button>
          <Button 
            variant="outlined" 
            size="small" 
            sx={{ 
              color: '#f44336',
              borderColor: '#f44336',
              '&:hover': {
                borderColor: '#da190b',
                backgroundColor: 'rgba(244, 67, 54, 0.08)'
              },
              '& .MuiButton-startIcon': {
                color: '#f44336'
              }
            }}
          >
            <CancelRoundedIcon sx={{ fontSize: 20, mr: 1, color: '#f44336' }} />
            Set Check as Unreleased
          </Button>
          
          <Typography variant="body2" className="condo-payment-assign-label">
            Assign To RF No
          </Typography>
          <FormControl size="small" className="condo-payment-assign-select">
            <Select defaultValue="12028">
              <MenuItem value="12028">12028</MenuItem>
            </Select>
          </FormControl>
          <Button variant="contained" size="small" startIcon={<AssignmentTurnedInRoundedIcon />}>
            Assign
          </Button>
        </Stack>
      </Box>

      {/* Data Table */}
      <DataTableCard
        title="Payment Records"
        showExport={false}
        totalEntries={2}
        startEntry={1}
        endEntry={2}
        currentPage={1}
        totalPages={1}
      >
        <TableContainer className="data-table-wrapper">
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell></TableCell>
                <TableCell padding="checkbox">
                  <Checkbox size="small" />
                </TableCell>
                <TableCell></TableCell>
                <TableCell>Condo Unit</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Contract</TableCell>
                <TableCell colSpan={2}>Monthly Payment</TableCell>
                <TableCell>Check Release</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {PAYMENT_DATA.map((row) => (
                <React.Fragment key={row.id}>
                  <TableRow hover>
                    <TableCell className="action-cell">
                      <IconButton 
                        size="small"
                        onClick={() => handleToggleRow(row.id)}
                        sx={{ 
                          color: 'var(--color-brand-primary)',
                          transform: expandedRow === row.id ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s'
                        }}
                      >
                        <ExpandMoreRoundedIcon />
                      </IconButton>
                    </TableCell>
                    <TableCell padding="checkbox">
                      <Checkbox size="small" />
                    </TableCell>
                    <TableCell className="action-cell">
                      <Button 
                        variant="text"
                        size="small"
                        className="action-button"
                        onClick={() => handleToggleRow(row.id)}
                      >
                        {row.action}
                      </Button>
                    </TableCell>
                  <TableCell>
                    <Box className="cell-content-stacked">
                      <Typography variant="caption" className="cell-label">
                        UNIT
                      </Typography>
                      <Typography variant="body2" className="cell-value">
                        {row.unit}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box className="cell-content-stacked">
                      <Typography variant="caption" className="cell-label">
                        LESSOR
                      </Typography>
                      <Typography variant="body2" className="cell-value">
                        {row.contact}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box className="cell-content-stacked">
                      <Typography variant="caption" className="cell-label">
                        {row.contract}
                      </Typography>
                      <Typography variant="body2" className="cell-value">
                        {row.amountDue}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell colSpan={2}>
                    <Box className="monthly-payment-cell">
                      <Box className="cell-content-stacked">
                        <Typography variant="caption" className="cell-label">
                          AMOUNT DUE
                        </Typography>
                        <Typography variant="body2" className={`cell-value ${row.status ? `amount-${row.status}` : ''}`}>
                          {row.monthlyPayment}
                        </Typography>
                      </Box>
                      <Box className="cell-content-stacked">
                        <Typography variant="caption" className="cell-label">
                          PERIOD
                        </Typography>
                        <Typography variant="body2" className="cell-value">
                          {row.period}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell padding="checkbox">
                    <Checkbox size="small" />
                  </TableCell>
                </TableRow>

                {/* Expanded Row Content */}
                {expandedRow === row.id && (
                  <TableRow>
                    <TableCell colSpan={9} className="expanded-row-cell">
                      <Box className="expanded-row-content">
                        <Box className="expanded-row-grid">
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Unit Phone:</Typography>
                            <Typography variant="body2">n/a</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Capacity:</Typography>
                            <Typography variant="body2">0</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Contact:</Typography>
                            <Typography variant="body2">{row.contact}</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Lessee:</Typography>
                            <Typography variant="body2">Cleo Cortil</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Start Date:</Typography>
                            <Typography variant="body2">28/01/2022</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">End Date:</Typography>
                            <Typography variant="body2">30/09/2025</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Month(s):</Typography>
                            <Typography variant="body2">1 Month(s)</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">RF No:</Typography>
                            <Typography variant="body2">12028</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Acct Entry Date:</Typography>
                            <Typography variant="body2">28/01/2022</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Payment Date:</Typography>
                            <Typography variant="body2">15/02/2022</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Receipt No:</Typography>
                            <Typography variant="body2">RCP-2022-001</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Mode of Payment:</Typography>
                            <Typography variant="body2">1 month</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Condo Company:</Typography>
                            <Typography variant="body2">Oriental KH Management</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Condo Sharing:</Typography>
                            <Typography variant="body2">No</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Check No:</Typography>
                            <Typography variant="body2">CHK-789456</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Released By:</Typography>
                            <Typography variant="body2">John Doe</Typography>
                          </Box>
                          <Box className="expanded-row-item">
                            <Typography variant="caption" className="expanded-row-label">Released On:</Typography>
                            <Typography variant="body2">20/02/2022</Typography>
                          </Box>
                        </Box>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </DataTableCard>

    </PageLayout>
  );
}
