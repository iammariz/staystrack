import * as React from "react";
import {
  Typography, Button, TextField, Box,
  FormControl, InputLabel, Select, MenuItem,
  Table, TableBody, TableCell, TableHead, TableRow, TableContainer,
  IconButton
} from "../../components/mui";
import {
  AddRoundedIcon, AssignmentTurnedInRoundedIcon
} from "../../components/icons";

import "../../styles/main.css";
import "../../styles/pages/submitRf.css";
import PageLayout from "../../components/shared/PageLayout";
import PageHeader from "../../components/shared/PageHeader";

// Hardcoded data - Backend developer will replace with API calls
const INITIAL_PARTICULARS = [
  { id: 1, description: "", qty: "", unitCost: "", total: 0 }
];

export default function SubmitRf({ onLogout, onNavigate }) {
  const [subject, setSubject] = React.useState("");
  const [paymentTerm, setPaymentTerm] = React.useState("Cash");
  const [currency, setCurrency] = React.useState("PHP");
  const [remarks, setRemarks] = React.useState("");
  const [vendor, setVendor] = React.useState("");
  const [particulars, setParticulars] = React.useState(INITIAL_PARTICULARS);

  const handleAddParticular = () => {
    const newId = particulars.length + 1;
    setParticulars([
      ...particulars,
      { id: newId, description: "", qty: "", unitCost: "", total: 0 }
    ]);
  };

  const handleParticularChange = (id, field, value) => {
    setParticulars(particulars.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        
        // Calculate total if qty or unitCost changes
        if (field === 'qty' || field === 'unitCost') {
          const qty = parseFloat(field === 'qty' ? value : updated.qty) || 0;
          const unitCost = parseFloat(field === 'unitCost' ? value : updated.unitCost) || 0;
          updated.total = qty * unitCost;
        }
        
        return updated;
      }
      return item;
    }));
  };

  const calculateGrandTotal = () => {
    return particulars.reduce((sum, item) => sum + (item.total || 0), 0).toFixed(2);
  };

  const handleSubmit = () => {
    console.log("Submitting RF:", {
      subject,
      paymentTerm,
      currency,
      remarks,
      particulars,
      vendor,
      total: calculateGrandTotal()
    });
    // Backend developer will implement API call here
  };

  return (
    <PageLayout 
      activeKey="submit-rf" 
      onLogout={onLogout} 
      onNavigate={onNavigate}
      className="page-content"
    >
      {/* RF Form */}
      <Box className="content-box submit-rf-form">
        {/* Header */}
        <Box className="submit-rf-header">
          <Box className="submit-rf-header-icon">
            <AssignmentTurnedInRoundedIcon />
          </Box>
          <Box className="submit-rf-header-content">
            <Typography variant="h5" className="submit-rf-header-title">
              Submit Condo RF
            </Typography>
            <Typography variant="body2" className="submit-rf-header-description">
              Create and submit requisition forms for condo-related expenses and purchases.
            </Typography>
          </Box>
        </Box>

        {/* Subject */}
        <Box className="submit-rf-field">
          <TextField
            fullWidth
            required
            size="small"
            label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter subject"
          />
        </Box>

        {/* Payment Term & Currency */}
        <Box className="submit-rf-row">
          <FormControl fullWidth size="small">
            <InputLabel>Payment Term</InputLabel>
            <Select
              value={paymentTerm}
              onChange={(e) => setPaymentTerm(e.target.value)}
              label="Payment Term"
            >
              <MenuItem value="Cash">Cash</MenuItem>
              <MenuItem value="Check">Check</MenuItem>
              <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
              <MenuItem value="Credit Card">Credit Card</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth size="small">
            <InputLabel>Currency</InputLabel>
            <Select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              label="Currency"
            >
              <MenuItem value="PHP">PHP</MenuItem>
              <MenuItem value="USD">USD</MenuItem>
              <MenuItem value="EUR">EUR</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Remarks */}
        <Box className="submit-rf-field">
          <TextField
            fullWidth
            multiline
            rows={4}
            size="small"
            label="Remarks"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Enter remarks"
          />
        </Box>

        {/* Add Button */}
        <Box className="submit-rf-add-section">
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={handleAddParticular}
            size="small"
          >
            Add
          </Button>
        </Box>

        {/* Particulars Table */}
        <Box className="submit-rf-particulars">
          <Typography variant="h6" className="submit-rf-section-title">
            Particulars
          </Typography>
          
          <TableContainer className="data-table-wrapper">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Description</TableCell>
                  <TableCell className="align-right">Qty</TableCell>
                  <TableCell className="align-right">Unit Cost</TableCell>
                  <TableCell className="align-right">Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {particulars.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <TextField
                        fullWidth
                        size="small"
                        value={item.description}
                        onChange={(e) => handleParticularChange(item.id, 'description', e.target.value)}
                        placeholder="Enter description"
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        fullWidth
                        size="small"
                        type="number"
                        value={item.qty}
                        onChange={(e) => handleParticularChange(item.id, 'qty', e.target.value)}
                        placeholder="0"
                        className="align-right"
                      />
                    </TableCell>
                    <TableCell>
                      <TextField
                        fullWidth
                        size="small"
                        type="number"
                        value={item.unitCost}
                        onChange={(e) => handleParticularChange(item.id, 'unitCost', e.target.value)}
                        placeholder="0.00"
                        className="align-right"
                      />
                    </TableCell>
                    <TableCell className="align-right">
                      <Typography variant="body2" className="submit-rf-total">
                        {item.total.toFixed(2)}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
                
                {/* Total Row */}
                <TableRow className="submit-rf-total-row">
                  <TableCell colSpan={3}>
                    <Typography variant="body2" className="submit-rf-total-label">
                      Total
                    </Typography>
                  </TableCell>
                  <TableCell className="align-right">
                    <Typography variant="body2" className="submit-rf-grand-total">
                      {calculateGrandTotal()}
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        {/* Vendor */}
        <Box className="submit-rf-field">
          <TextField
            fullWidth
            multiline
            rows={4}
            size="small"
            label="Vendor"
            value={vendor}
            onChange={(e) => setVendor(e.target.value)}
            placeholder="Enter vendor details"
          />
        </Box>

        {/* Submit Button */}
        <Box className="submit-rf-actions">
          <Button
            variant="contained"
            onClick={handleSubmit}
            size="large"
          >
            Submit Request
          </Button>
        </Box>
      </Box>
    </PageLayout>
  );
}
