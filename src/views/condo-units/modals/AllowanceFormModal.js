import * as React from "react";
import {
  Box,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography
} from "../../../components/mui";
import Modal from "../../../components/shared/Modal";
import { useToast } from "../../../components/shared/ToastProvider";

import "../../../styles/main.css";
import "../../../styles/pages/condoUnitDetail.css";

// UI-only form for creating/updating an allowance record.
export default function AllowanceFormModal({
  open,
  onClose,
  mode = "add", // "add" | "edit"
  initialValues = {}
}) {
  const isEdit = mode === "edit";
  const { showToast } = useToast();

  const handlePrimaryClick = () => {
    showToast({
      message: isEdit ? "Allowance updated" : "Allowance created",
      severity: "success"
    });
    if (onClose) onClose();
  };

  const actions = (
    <>
      <Button variant="outlined" onClick={onClose}>
        Cancel
      </Button>
      <Button variant="contained" onClick={handlePrimaryClick}>
        {isEdit ? "Update" : "Create"}
      </Button>
    </>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Edit Allowance" : "Create Allowance"}
      actions={actions}
      maxWidth="sm"
      fullWidth
    >
      <Box className="modal-form-grid" style={{ marginTop: 8 }}>
        {/* Condo Unit */}
        <Box className="modal-form-row">
          <FormControl fullWidth required size="small">
            <InputLabel>Condo Unit</InputLabel>
            <Select
              defaultValue={initialValues.condoUnit || "Three Central - 28F Three Central"}
              label="Condo Unit"
            >
              <MenuItem value="Three Central - 28F Three Central">Three Central - 28F Three Central</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Amount with PHP prefix */}
        <Box className="modal-form-row" display="flex" gap={1}>
          <Box display="flex" alignItems="center" px={0.5}>
            <Typography variant="body2">PHP</Typography>
          </Box>
          <TextField
            fullWidth
            required
            size="small"
            type="number"
            label="Amount"
            placeholder="0.00"
            defaultValue={initialValues.amountValue || "8750.00"}
            inputProps={{ step: "0.01" }}
          />
        </Box>

        {/* Payment Date (month/year simplified as date field) */}
        <TextField
          fullWidth
          required
          size="small"
          type="date"
          className="modal-form-row"
          label="Payment Date"
          InputLabelProps={{ shrink: true }}
          defaultValue={initialValues.paymentDateRaw || ""}
        />

        {/* Payment To */}
        <TextField
          fullWidth
          required
          size="small"
          className="modal-form-row"
          label="Payment To"
          defaultValue={initialValues.paymentTo || ""}
        />

        {/* Condo Company / Condo Sharing */}
        <Box className="modal-form-row" display="flex" gap={1}>
          <FormControl fullWidth required size="small">
            <InputLabel>Condo Company</InputLabel>
            <Select
              defaultValue={initialValues.condoCompany || "Caspo"}
              label="Condo Company"
            >
              <MenuItem value="Caspo">Caspo</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth required size="small">
            <InputLabel>Condo Sharing</InputLabel>
            <Select
              defaultValue={initialValues.condoSharing || "Not Shared"}
              label="Condo Sharing"
            >
              <MenuItem value="Not Shared">Not Shared</MenuItem>
              <MenuItem value="Shared">Shared</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Remarks */}
        <TextField
          fullWidth
          multiline
          rows={3}
          size="small"
          className="modal-form-row"
          label="Remarks"
          defaultValue={initialValues.remarks || ""}
        />
      </Box>
    </Modal>
  );
}
