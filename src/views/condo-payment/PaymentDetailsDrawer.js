import * as React from "react";
import { Box, Typography, TextField, Button } from "../../components/mui";
import Drawer from "../../components/shared/Drawer";
import "../../styles/pages/paymentDetailsDrawer.css";

/**
 * Payment Details Drawer Component
 * Shows detailed payment information in a side drawer (VIEW ONLY)
 * 
 * Backend developer will add:
 * - API calls to fetch payment details
 * - State management
 */
export default function PaymentDetailsDrawer({ open, onClose, paymentData }) {
  // Hardcoded detail fields - Backend will replace with actual data
  const title = "Payment Details";

  return (
    <Drawer open={open} onClose={onClose} title={title} width="700px">
      <Box className="payment-details-form">
        {/* Unit Information */}
        <Box className="payment-details-section">
          <Typography variant="subtitle2" className="payment-details-section-title">
            Unit Information
          </Typography>
          <Box className="payment-details-grid">
            <TextField
              label="Condo Unit"
              defaultValue={paymentData?.unit || "1024 Jazz Residences"}
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Unit Phone"
              defaultValue="n/a"
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Capacity"
              defaultValue="0"
              size="small"
              type="number"
              fullWidth
              InputProps={{ readOnly: true }}
            />
          </Box>
        </Box>

        {/* Contact Information */}
        <Box className="payment-details-section">
          <Typography variant="subtitle2" className="payment-details-section-title">
            Contact Information
          </Typography>
          <Box className="payment-details-grid">
            <TextField
              label="Contact"
              defaultValue={paymentData?.contact || "n/a"}
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Lessee"
              defaultValue="Cleo Cortil"
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
          </Box>
        </Box>

        {/* Contract Details */}
        <Box className="payment-details-section">
          <Typography variant="subtitle2" className="payment-details-section-title">
            Contract Details
          </Typography>
          <Box className="payment-details-grid">
            <TextField
              label="Start Date"
              type="date"
              defaultValue="2022-01-28"
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="End Date"
              type="date"
              defaultValue="2025-09-30"
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Month(s)"
              defaultValue="1 Month(s)"
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="RF No"
              defaultValue=""
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Acct Entry Date"
              type="date"
              defaultValue="2022-01-28"
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Payment Date"
              type="date"
              defaultValue=""
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Receipt No"
              defaultValue=""
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Mode of Payment"
              defaultValue="1 month"
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
          </Box>
        </Box>

        {/* Company Information */}
        <Box className="payment-details-section">
          <Typography variant="subtitle2" className="payment-details-section-title">
            Company Information
          </Typography>
          <Box className="payment-details-grid">
            <TextField
              label="Condo Company"
              defaultValue=""
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Condo Sharing"
              defaultValue=""
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
          </Box>
        </Box>

        {/* Payment Information */}
        <Box className="payment-details-section">
          <Typography variant="subtitle2" className="payment-details-section-title">
            Payment Information
          </Typography>
          <Box className="payment-details-grid">
            <TextField
              label="Check No"
              defaultValue=""
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Released By"
              defaultValue=""
              size="small"
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Released On"
              type="date"
              defaultValue=""
              size="small"
              fullWidth
              InputLabelProps={{ shrink: true }}
              InputProps={{ readOnly: true }}
            />
          </Box>
        </Box>

        {/* Remarks */}
        <Box className="payment-details-section">
          <Typography variant="subtitle2" className="payment-details-section-title">
            Remarks
          </Typography>
          <TextField
            multiline
            rows={3}
            defaultValue=""
            size="small"
            fullWidth
            placeholder="No remarks"
            InputProps={{ readOnly: true }}
          />
        </Box>

        {/* Close Button */}
        <Box className="payment-details-actions">
          <Button variant="contained" onClick={onClose} fullWidth>
            Close
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
