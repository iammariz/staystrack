// Condo Unit Detail mock page - all data is hard-coded for UI only.
// Backend developers will replace these constants with live data.
import * as React from "react";
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "../../components/mui";
import { ApartmentRoundedIcon, ChevronLeftRoundedIcon, AddRoundedIcon, SwapVertRoundedIcon, EditRoundedIcon, SettingsRoundedIcon } from "../../components/icons";

import "../../styles/main.css";
import "../../styles/pages/condoUnitDetail.css";
import PageLayout from "../../components/shared/PageLayout";
import PageHeader from "../../components/shared/PageHeader";
import CondoUnitFormModal from "./modals/AddCondoUnitModal";
import ContractFormModal from "./modals/ContractFormModal";

const OVERVIEW_ITEMS = [
  { label: "Condo", value: "Oriental KH" },
  { label: "Parking Slots", value: "0" },
  { label: "Parking Slot Details", value: "Not assigned" },
  { label: "Maid Name", value: "Chi Kien Trinh" },
  { label: "Main Number", value: "—" },
  { label: "Address", value: "Phnom Penh, Cambodia" },
  { label: "Unit", value: "1003 Oriental KH" },
  { label: "Rooms", value: "1" },
  { label: "Furnish Type", value: "Semi-furnished" },
  { label: "Occupants / Capacity", value: "1 / 1" },
  { label: "Unit Phone", value: "—" },
  { label: "Floor Area", value: "—" },
  { label: "Condo Company", value: "iCondo" },
  { label: "Unit Leader", value: "Chi Kien Trinh" },
  { label: "Allowance", value: "PHP 200.00" },
  { label: "Condo Sharing", value: "Not Shared" },
  { label: "In-Charge", value: "VT027 (Ken)" }
];

const CONTRACTS = [
  {
    id: "latest",
    label: "Contract Start Date : 07/02/2025 (Latest)",
    fields: [
      // Rental column
      { label: "Rental Fee", value: "PHP 650.00", group: "rental" },
      { label: "Payment Term", value: "6 months", group: "rental" },
      { label: "Monthly Rent", value: "PHP 108.33", group: "rental" },
      { label: "Contract Start Date", value: "07/02/2025", group: "rental" },
      { label: "Contract End Date", value: "06/02/2026", group: "rental" },
      { label: "Termination Date", value: "—", group: "rental" },
      { label: "Active", value: "Yes", type: "chip", color: "success", group: "rental" },
      { label: "Remarks", value: "—", group: "rental" },

      // Security column
      { label: "Security Deposit", value: "PHP 750.00", group: "security" },
      { label: "Security Months", value: "1", group: "security" },
      { label: "Security Ref No", value: "—", group: "security" },
      { label: "Security Receipt Date", value: "—", group: "security" },
      { label: "Skip Security Deposit Alert", value: "No", group: "security" },
      { label: "Security Deposit Returned Amount", value: "PHP 0.00", group: "security" },
      { label: "Security Deposit Returned Date", value: "—", group: "security" },
      { label: "Security Deposit Expense", value: "—", group: "security" },

      // Advance column
      { label: "Advance Payment", value: "PHP 0.00", group: "advance" },
      { label: "Advance Months", value: "0", group: "advance" },
      { label: "Advance Credit", value: "PHP 0.00", group: "advance" },
      { label: "Advance Receipt Date", value: "—", group: "advance" },
      { label: "Broker Name", value: "—", group: "advance" },
      { label: "Broker Phone Number", value: "—", group: "advance" },
      { label: "Broker E-mail", value: "—", group: "advance" },
      { label: "Lessee", value: "JK", group: "advance" },
      { label: "Lessee Address", value: "PP", group: "advance" },

      // Lessor column
      { label: "Lessor", value: "Sarbouen Sivutha", group: "lessor" },
      { label: "Lessor Phone", value: "—", group: "lessor" },
      { label: "Lessor Bank Acct Name", value: "—", group: "lessor" },
      { label: "Lessor Bank Acct No", value: "—", group: "lessor" },
      { label: "Lessor Bank", value: "—", group: "lessor" },
      { label: "Lessor Bank Name", value: "—", group: "lessor" },
      { label: "Lessor Bank Address", value: "—", group: "lessor" },
      { label: "Bank Swift Code", value: "—", group: "lessor" }
    ]
  },
  {
    id: "previous",
    label: "Contract Start Date : 07/02/2024",
    fields: [
      // Rental column
      { label: "Rental Fee", value: "PHP 650.00", group: "rental" },
      { label: "Payment Term", value: "6 months", group: "rental" },
      { label: "Monthly Rent", value: "PHP 108.33", group: "rental" },
      { label: "Contract Start Date", value: "07/02/2024", group: "rental" },
      { label: "Contract End Date", value: "06/02/2025", group: "rental" },
      { label: "Termination Date", value: "—", group: "rental" },
      { label: "Active", value: "No", type: "chip", color: "error", group: "rental" },
      { label: "Remarks", value: "—", group: "rental" },

      // Security column
      { label: "Security Deposit", value: "PHP 750.00", group: "security" },
      { label: "Security Months", value: "1", group: "security" },
      { label: "Security Ref No", value: "—", group: "security" },
      { label: "Security Receipt Date", value: "—", group: "security" },
      { label: "Skip Security Deposit Alert", value: "No", group: "security" },
      { label: "Security Deposit Returned Amount", value: "PHP 0.00", group: "security" },
      { label: "Security Deposit Returned Date", value: "—", group: "security" },
      { label: "Security Deposit Expense", value: "—", group: "security" },

      // Advance column
      { label: "Advance Payment", value: "PHP 0.00", group: "advance" },
      { label: "Advance Months", value: "0", group: "advance" },
      { label: "Advance Credit", value: "PHP 0.00", group: "advance" },
      { label: "Advance Receipt Date", value: "—", group: "advance" },
      { label: "Broker Name", value: "—", group: "advance" },
      { label: "Broker Phone Number", value: "—", group: "advance" },
      { label: "Broker E-mail", value: "—", group: "advance" },

      // Lessor column
      { label: "Lessor", value: "Sarbouen Sivutha", group: "lessor" },
      { label: "Lessor Phone", value: "—", group: "lessor" },
      { label: "Lessor Bank Acct Name", value: "—", group: "lessor" },
      { label: "Lessor Bank Acct No", value: "—", group: "lessor" },
      { label: "Lessor Bank", value: "—", group: "lessor" },
      { label: "Lessor Bank Name", value: "—", group: "lessor" },
      { label: "Lessor Bank Address", value: "—", group: "lessor" },
      { label: "Bank Swift Code", value: "—", group: "lessor" },
      { label: "Lessee", value: "JK", group: "lessor" },
      { label: "Lessee Address", value: "PP", group: "lessor" }
    ]
  }
];

const DETAIL_TABLES = [
  {
    id: "misc-expenses",
    title: "Active Misc Expenses",
    manageLabel: "Manage Misc Expense",
    columns: ["Type", "Amount", "Start Date", "Payable To", "In-Charge", "Remarks"]
  },
  {
    id: "utilities",
    title: "Active Utilities",
    manageLabel: "Manage Utilities",
    columns: [
      "Type",
      "Account Name",
      "Account No",
      "Amount",
      "Start Date",
      "Payable To",
      "In-Charge",
      "Remarks"
    ]
  },
  {
    id: "inventory",
    title: "Inventory",
    manageLabel: "Manage Inventory",
    columns: ["Room", "Item", "Purchased", "Qty", "Total", "Remarks"]
  },
  {
    id: "attachments",
    title: "Attachments",
    manageLabel: "Manage Attachment",
    columns: ["File", "Date Created"]
  }
];

function DetailSection({ title, actions, children }) {
  return (
    <Box className="condo-unit-detail-section">
      <Box className="condo-unit-detail-section-header">
        <Typography
          variant="subtitle1"
          className="card-title"
        >
          {title}
        </Typography>
        {actions ? <div className="condo-unit-detail-section-actions">{actions}</div> : null}
      </Box>
      {children}
    </Box>
  );
}

function DetailGrid({ items, columns = 4 }) {
  return (
    <Box className={`condo-unit-detail-grid condo-unit-detail-grid--cols-${columns}`}>
      {items.map((item) => (
        <Box className="condo-unit-detail-item" key={`${item.label}-${item.value}`}>
          <Typography variant="caption" className="condo-unit-detail-item-label">
            {item.label}
          </Typography>
          {item.type === "chip" ? (
            <Chip
              size="small"
              label={item.value}
              color={item.color || "default"}
              className="condo-unit-detail-chip"
            />
          ) : (
            <Typography variant="body2" className="condo-unit-detail-item-value">
              {item.value || "—"}
            </Typography>
          )}
        </Box>
      ))}
    </Box>
  );
}

const MISC_EXPENSE_ROWS = [
  {
    type: "Internet",
    amount: "PHP 0.00",
    startDate: "25/10/2023",
    payableTo: "Converge",
    inCharge: "",
    remarks: ""
  },
  {
    type: "Appliance",
    amount: "PHP 0.00",
    startDate: "16/10/2023",
    payableTo: "",
    inCharge: "",
    remarks: ""
  },
  {
    type: "Start Up Supplies",
    amount: "PHP 100,000.00",
    startDate: "06/10/2023",
    payableTo: "",
    inCharge: "",
    remarks: ""
  },
  {
    type: "Stay In Allowance",
    amount: "PHP 17,500.00",
    startDate: "01/10/2023",
    payableTo: "",
    inCharge: "",
    remarks: ""
  }
];

// Payments tab - hard-coded sample data (2 rows each)
const RENTAL_PAYMENT_ROWS = [
  {
    acctEntryDate: "01/10/2023",
    periodCovered: "01/10/2023 - 30/09/2024",
    receiptNo: "11228",
    paymentDate: "05/10/2023",
    rfNo: "11228",
    checkNo: "CHK-001",
    amount: "PHP 480,000.00",
    remarks: "Initial contract payment",
    status: "credit"
  },
  {
    acctEntryDate: "01/10/2024",
    periodCovered: "01/10/2024 - 30/11/2024",
    receiptNo: "11766",
    paymentDate: "27/09/2024",
    rfNo: "11766",
    checkNo: "CHK-002",
    amount: "PHP 80,000.00",
    remarks: "Extension payment",
    status: "debit"
  }
];

const MISC_PAYMENT_ROWS = [
  {
    acctEntryDate: "01/08/2025",
    periodCovered: "01/08/2025 - 31/08/2025",
    paymentDate: "15/08/2025",
    expenseType: "Internet",
    amount: "PHP 4,800.00",
    rfNo: "M-2025-001",
    checkNo: "",
    payableTo: "Converge",
    condoCompany: "Caspo",
    condoSharing: "Not Shared",
    remarks: "Monthly bill"
  },
  {
    acctEntryDate: "01/07/2025",
    periodCovered: "01/07/2025 - 31/07/2025",
    paymentDate: "10/07/2025",
    expenseType: "Appliance",
    amount: "PHP 3,001.80",
    rfNo: "M-2025-002",
    checkNo: "",
    payableTo: "",
    condoCompany: "Caspo",
    condoSharing: "Not Shared",
    remarks: "Microwave amortization"
  }
];

const UTILITY_PAYMENT_ROWS = [
  {
    acctEntryDate: "01/10/2024",
    periodCovered: "16/09/2024 - 15/10/2024",
    paymentDate: "29/10/2024",
    utilityType: "Electricity",
    amount: "PHP 6,546.06",
    rfNo: "U-2024-001",
    checkNo: "",
    payableTo: "Meralco",
    condoCompany: "Caspo",
    condoSharing: "Not Shared",
    remarks: ""
  },
  {
    acctEntryDate: "01/09/2024",
    periodCovered: "16/08/2024 - 15/09/2024",
    paymentDate: "04/10/2024",
    utilityType: "Electricity",
    amount: "PHP 10,179.69",
    rfNo: "U-2024-002",
    checkNo: "",
    payableTo: "Meralco",
    condoCompany: "Caspo",
    condoSharing: "Not Shared",
    remarks: ""
  }
];

const MAINTENANCE_ROWS = [
  {
    date: "01/08/2024",
    description: "Aircon cleaning",
    inCharge: "Building Admin",
    total: "PHP 3,500.00",
    acctEntryDate: "05/08/2024"
  },
  {
    date: "15/09/2024",
    description: "Plumbing repair",
    inCharge: "Maintenance",
    total: "PHP 2,150.00",
    acctEntryDate: "18/09/2024"
  }
];

const ALLOWANCE_ROWS = [
  {
    payment: "Oct 2024 Allowance",
    payableTo: "JK",
    remarks: "Stay-in allowance",
    amount: "PHP 17,500.00",
    condoCompany: "Caspo",
    condoSharing: "Not Shared"
  },
  {
    payment: "Nov 2024 Allowance",
    payableTo: "JK",
    remarks: "Stay-in allowance",
    amount: "PHP 17,500.00",
    condoCompany: "Caspo",
    condoSharing: "Not Shared"
  }
];

const ATTACHMENT_ROWS = [
  {
    file: "28f-threeeen-microwave.pdf",
    dateCreated: "08/11/2023"
  }
];

const UTILITIES_ROWS = [
  {
    type: "Electricity",
    accountName: "Meralco",
    accountNo: "0",
    amount: "PHP 0.00",
    startDate: "07/12/2023",
    payableTo: "Meralco",
    inCharge: "",
    remarks: ""
  }
];

function DetailTableSection({ id, title, columns, manageLabel }) {
  return (
    <DetailSection
      title={title}
      actions={
        manageLabel ? (
          <Button
            variant="outlined"
            size="small"
            className="condo-unit-detail-action-button"
            startIcon={manageLabel.startsWith("Add") ? <AddRoundedIcon /> : <SettingsRoundedIcon />}
          >
            {manageLabel}
          </Button>
        ) : null
      }
    >
      <TableContainer className="condo-unit-detail-table-container">
        <Table size="small" className="condo-unit-detail-table" aria-labelledby={id}>
          <TableHead className="condo-unit-detail-table-head">
            <TableRow>
              {columns.map((column) => (
                <TableCell key={`${id}-${column}`}>{column}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {id === "misc-expenses" && (
              MISC_EXPENSE_ROWS.map((row, index) => (
                <TableRow key={`${id}-row-${index}`}>
                  <TableCell>{row.type}</TableCell>
                  <TableCell className="condo-unit-detail-amount-cell">{row.amount}</TableCell>
                  <TableCell>{row.startDate}</TableCell>
                  <TableCell>{row.payableTo || ""}</TableCell>
                  <TableCell>{row.inCharge || ""}</TableCell>
                  <TableCell>{row.remarks || ""}</TableCell>
                </TableRow>
              ))
            )}

            {id === "utilities" && (
              UTILITIES_ROWS.map((row, index) => (
                <TableRow key={`${id}-row-${index}`}>
                  <TableCell>{row.type}</TableCell>
                  <TableCell>{row.accountName}</TableCell>
                  <TableCell>{row.accountNo}</TableCell>
                  <TableCell className="condo-unit-detail-amount-cell">{row.amount}</TableCell>
                  <TableCell>{row.startDate}</TableCell>
                  <TableCell>{row.payableTo || ""}</TableCell>
                  <TableCell>{row.inCharge || ""}</TableCell>
                  <TableCell>{row.remarks || ""}</TableCell>
                </TableRow>
              ))
            )}

            {id === "attachments" && (
              ATTACHMENT_ROWS.map((row, index) => (
                <TableRow key={`${id}-row-${index}`}>
                  <TableCell>{row.file}</TableCell>
                  <TableCell>{row.dateCreated}</TableCell>
                </TableRow>
              ))
            )}

            {id === "rental-payments" && (
              RENTAL_PAYMENT_ROWS.map((row, index) => (
                <TableRow key={`${id}-row-${index}`}>
                  <TableCell>{row.acctEntryDate}</TableCell>
                  <TableCell>{row.periodCovered}</TableCell>
                  <TableCell>{row.receiptNo}</TableCell>
                  <TableCell>{row.paymentDate}</TableCell>
                  <TableCell>{row.rfNo}</TableCell>
                  <TableCell>{row.checkNo}</TableCell>
                  <TableCell
                    className={
                      `condo-unit-detail-amount-cell ` +
                      (row.status === "credit"
                        ? "condo-unit-detail-amount-positive"
                        : row.status === "debit"
                        ? "condo-unit-detail-amount-negative"
                        : "")
                    }
                  >
                    {row.amount}
                  </TableCell>
                  <TableCell>{row.remarks}</TableCell>
                </TableRow>
              ))
            )}

            {id === "rental-payments" && (
              <TableRow className="condo-unit-detail-total-row">
                <TableCell colSpan={6} className="condo-unit-detail-total-label-cell">
                  Total
                </TableCell>
                <TableCell className="condo-unit-detail-amount-cell condo-unit-detail-amount-total">
                  PHP 560,000.00
                </TableCell>
                <TableCell />
              </TableRow>
            )}

            {id === "misc-payments" && (
              MISC_PAYMENT_ROWS.map((row, index) => (
                <TableRow key={`${id}-row-${index}`}>
                  <TableCell>{row.acctEntryDate}</TableCell>
                  <TableCell>{row.periodCovered}</TableCell>
                  <TableCell>{row.paymentDate}</TableCell>
                  <TableCell>{row.expenseType}</TableCell>
                  <TableCell className="condo-unit-detail-amount-cell">{row.amount}</TableCell>
                  <TableCell>{row.rfNo}</TableCell>
                  <TableCell>{row.checkNo}</TableCell>
                  <TableCell>{row.payableTo}</TableCell>
                  <TableCell>{row.condoCompany}</TableCell>
                  <TableCell>{row.condoSharing}</TableCell>
                  <TableCell>{row.remarks}</TableCell>
                </TableRow>
              ))
            )}

            {id === "utility-payments" && (
              UTILITY_PAYMENT_ROWS.map((row, index) => (
                <TableRow key={`${id}-row-${index}`}>
                  <TableCell>{row.acctEntryDate}</TableCell>
                  <TableCell>{row.periodCovered}</TableCell>
                  <TableCell>{row.paymentDate}</TableCell>
                  <TableCell>{row.utilityType}</TableCell>
                  <TableCell className="condo-unit-detail-amount-cell">{row.amount}</TableCell>
                  <TableCell>{row.rfNo}</TableCell>
                  <TableCell>{row.checkNo}</TableCell>
                  <TableCell>{row.payableTo}</TableCell>
                  <TableCell>{row.condoCompany}</TableCell>
                  <TableCell>{row.condoSharing}</TableCell>
                  <TableCell>{row.remarks}</TableCell>
                </TableRow>
              ))
            )}

            {id === "maintenance" && (
              MAINTENANCE_ROWS.map((row, index) => (
                <TableRow key={`${id}-row-${index}`}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.description}</TableCell>
                  <TableCell>{row.inCharge}</TableCell>
                  <TableCell className="condo-unit-detail-numeric-cell">{row.total}</TableCell>
                  <TableCell>{row.acctEntryDate}</TableCell>
                </TableRow>
              ))
            )}

            {id === "allowance" && (
              ALLOWANCE_ROWS.map((row, index) => (
                <TableRow key={`${id}-row-${index}`}>
                  <TableCell>{row.payment}</TableCell>
                  <TableCell>{row.payableTo}</TableCell>
                  <TableCell>{row.remarks}</TableCell>
                  <TableCell className="condo-unit-detail-amount-cell">{row.amount}</TableCell>
                  <TableCell>{row.condoCompany}</TableCell>
                  <TableCell>{row.condoSharing}</TableCell>
                </TableRow>
              ))
            )}

            {id !== "misc-expenses" && id !== "utilities" && id !== "attachments" &&
             id !== "rental-payments" && id !== "misc-payments" && id !== "utility-payments" &&
             id !== "maintenance" && id !== "allowance" && (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  align="center"
                  className="condo-unit-detail-empty-cell"
                >
                  No records found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </DetailSection>
  );
}

export default function CondoUnitDetail({ onLogout, onNavigate }) {
  const [activeTab, setActiveTab] = React.useState("info");
  const [showOtherContracts, setShowOtherContracts] = React.useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);
  const [isContractModalOpen, setIsContractModalOpen] = React.useState(false);
  const [contractModalMode, setContractModalMode] = React.useState("add"); // "add" | "edit"

  const handleBack = () => {
    if (typeof onNavigate === "function") {
      onNavigate({ key: "condo-units" });
    }
  };

  return (
    <PageLayout activeKey="condo-units" onLogout={onLogout} onNavigate={onNavigate} className="page-content">
      <Box className="condo-unit-detail-header-actions">
        <Button
          variant="text"
          startIcon={<ChevronLeftRoundedIcon />}
          className="condo-unit-detail-action-button"
          onClick={handleBack}
        >
          Back to list
        </Button>
      </Box>

      {/* Primary container: Condo Unit Info only */}
      <Paper elevation={0} className="content-box condo-unit-detail-card">
        <DetailSection
          title="Condo Unit Info"
          actions={
            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                size="small"
                className="condo-unit-detail-action-button"
                startIcon={<EditRoundedIcon />}
                onClick={() => setIsEditModalOpen(true)}
              >
                Edit
              </Button>
            </Stack>
          }
        >
          <Box className="expanded-row-grid">
            {OVERVIEW_ITEMS.map((item) => (
              <Box className="expanded-row-item" key={`${item.label}-${item.value}`}>
                <Typography variant="caption" className="expanded-row-label">
                  {item.label}:
                </Typography>
                <Typography variant="body2">
                  {item.value || "—"}
                </Typography>
              </Box>
            ))}
          </Box>
        </DetailSection>
      </Paper>

      {/* Tabs strip (outside of container, reusing shared tabs-container styles like Condo Payment) */}
      <Box className="tabs-container">
        <Tabs
          value={activeTab}
          aria-label="Condo unit detail tabs"
          onChange={(_, value) => setActiveTab(value)}
        >
          <Tab value="info" label="Info" />
          <Tab value="payments" label="Payments" />
        </Tabs>
      </Box>

      {activeTab === "info" && (
        <>
          {/* Contract Info container */}
          <Paper elevation={0} className="content-box condo-unit-detail-card">
            <DetailSection
              title="Contract Info"
              actions={
                <Stack direction="row" spacing={1}>
                  <Button
                    variant="outlined"
                    size="small"
                    className="condo-unit-detail-action-button"
                    startIcon={<AddRoundedIcon />}
                    onClick={() => {
                      setContractModalMode("add");
                      setIsContractModalOpen(true);
                    }}
                  >
                    Add contract
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    className="condo-unit-detail-action-button"
                    startIcon={<SwapVertRoundedIcon />}
                    onClick={() => setShowOtherContracts((prev) => !prev)}
                  >
                    {showOtherContracts ? "Hide Other Contracts" : "Show Other Contracts"}
                  </Button>
                </Stack>
              }
            >
              {(showOtherContracts ? CONTRACTS : CONTRACTS.slice(0, 1)).map((contract) => (
                <Box key={contract.id} className="condo-unit-contract-block">
                  <Box className="condo-unit-contract-header">
                    <Typography variant="subtitle2" className="condo-unit-contract-label">
                      {contract.label}
                    </Typography>
                    <Button
                      variant="text"
                      size="small"
                      startIcon={<EditRoundedIcon fontSize="small" />}
                      onClick={() => {
                        setContractModalMode("edit");
                        setIsContractModalOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                  </Box>

                  <Box className="condo-unit-contract-grid">
                    {['rental', 'security', 'advance', 'lessor'].map((group) => (
                      <Box key={group} className="condo-unit-contract-column">
                        {contract.fields
                          .filter((item) => item.group === group)
                          .map((item) => (
                            <Box className="condo-unit-contract-item" key={`${group}-${item.label}-${item.value}`}>
                              <Typography variant="caption" className="condo-unit-contract-label-text">
                                {item.label}:
                              </Typography>
                              {item.type === "chip" ? (
                                <Chip
                                  size="small"
                                  label={item.value}
                                  color={item.color || "default"}
                                  className="condo-unit-detail-chip"
                                />
                              ) : (
                                <Typography variant="body2" className="condo-unit-contract-value">
                                  {item.value || "—"}
                                </Typography>
                              )}
                            </Box>
                          ))}
                      </Box>
                    ))}
                  </Box>
                </Box>
              ))}
            </DetailSection>
          </Paper>

          {/* Detail tables containers: Active Misc Expenses, Active Utilities, Inventory, Attachments */}
          {DETAIL_TABLES.map((table) => (
            <Paper
              key={table.id}
              elevation={0}
              className="content-box condo-unit-detail-card"
            >
              <DetailTableSection {...table} />
            </Paper>
          ))}
        </>
      )}

      {/* Edit Condo Unit modal (reuses CondoUnitFormModal content) */}
      <CondoUnitFormModal
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Condo Unit"
        primaryActionLabel="Update"
      />

      {/* Add/Edit Contract modal (shared for both modes) */}
      <ContractFormModal
        open={isContractModalOpen}
        onClose={() => setIsContractModalOpen(false)}
        title={contractModalMode === "edit" ? "Edit Contract" : "Add Contract"}
        primaryActionLabel={contractModalMode === "edit" ? "Update" : "Create"}
      />

      {activeTab === "payments" && (
        <>
          {/* Year filter above Rental Payments */}
          <Box className="condo-unit-detail-header-actions" sx={{ mb: 1 }}>
            <FormControl size="small">
              <InputLabel id="condo-unit-year-label">Year</InputLabel>
              <Select
                labelId="condo-unit-year-label"
                label="Year"
                defaultValue="all"
              >
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="2023">2023</MenuItem>
                <MenuItem value="2024">2024</MenuItem>
                <MenuItem value="2025">2025</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Rental Payments */}
          <Paper elevation={0} className="content-box condo-unit-detail-card">
            <DetailTableSection
              id="rental-payments"
              title="Rental Payments"
              manageLabel="Add Rental Payment"
              columns={["Acct Entry Date", "Period Covered", "Receipt No", "Payment Date", "RF No", "Check No", "Amount", "Remarks"]}
            />
          </Paper>

          {/* Misc Expense Payments */}
          <Paper elevation={0} className="content-box condo-unit-detail-card">
            <DetailTableSection
              id="misc-payments"
              title="Misc Expense Payments"
              manageLabel="Add Misc Expense Payment"
              columns={["Acct Entry Date", "Period Covered", "Payment Date", "Expense Type", "Amount", "RF No", "Check No", "Payable To", "Condo Company", "Condo Sharing", "Remarks"]}
            />
          </Paper>

          {/* Utility Payments */}
          <Paper elevation={0} className="content-box condo-unit-detail-card">
            <DetailTableSection
              id="utility-payments"
              title="Utility Payments"
              manageLabel="Add Utility Payment"
              columns={["Acct Entry Date", "Period Covered", "Payment Date", "Utility Type", "Amount", "RF No", "Check No", "Payable To", "Condo Company", "Condo Sharing", "Remarks"]}
            />
          </Paper>

          {/* Maintenance */}
          <Paper elevation={0} className="content-box condo-unit-detail-card">
            <DetailTableSection
              id="maintenance"
              title="Maintenance"
              manageLabel="Manage Maintenance"
              columns={["Date", "Description", "In-Charge", "Total", "Acct Entry Date"]}
            />
          </Paper>

          {/* Allowance */}
          <Paper elevation={0} className="content-box condo-unit-detail-card">
            <DetailTableSection
              id="allowance"
              title="Allowance"
              manageLabel="Add Allowance"
              columns={["Payment", "Payable To", "Remarks", "Amount", "Condo Company", "Condo Sharing"]}
            />
          </Paper>
        </>
      )}
    </PageLayout>
  );
}
