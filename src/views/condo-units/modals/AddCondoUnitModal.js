import * as React from "react";
import { 
  Button, TextField, Select, MenuItem, FormControl, InputLabel,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton
} from "../../../components/mui";
import Modal from "../../../components/shared/Modal";

/**
 * Add Condo Unit Modal Component
 * Reusable modal for creating new condo units
 */
export default function AddCondoUnitModal({ open, onClose, onSubmit }) {
  const [formData, setFormData] = React.useState({
    condo: "",
    unit: "",
    floorArea: "",
    parkingSlot: "",
    parkingSlotDetails: "",
    furnishType: "",
    unitPhone: "",
    unitLeader: "",
    inCharge: "",
    maidName: "",
    maidNumber: "",
    allowance: "",
    remarks: "",
    condoCompany: "",
    condoSharing: ""
  });

  const [rooms, setRooms] = React.useState([
    { name: "", capacity: 0 }
  ]);

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value
    });
  };

  const handleRoomChange = (index, field) => (event) => {
    const newRooms = [...rooms];
    newRooms[index][field] = event.target.value;
    setRooms(newRooms);
  };

  const handleAddRoom = () => {
    setRooms([...rooms, { name: "", capacity: 0 }]);
  };

  const handleDeleteRoom = (index) => {
    const newRooms = rooms.filter((_, i) => i !== index);
    setRooms(newRooms);
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit({ ...formData, rooms });
    }
    handleClose();
  };

  const handleClose = () => {
    // Reset form
    setFormData({
      condo: "",
      unit: "",
      floorArea: "",
      parkingSlot: "",
      parkingSlotDetails: "",
      furnishType: "",
      unitPhone: "",
      unitLeader: "",
      inCharge: "",
      maidName: "",
      maidNumber: "",
      allowance: "",
      remarks: "",
      condoCompany: "",
      condoSharing: ""
    });
    setRooms([{ name: "", capacity: 0 }]);
    onClose();
  };

  const actions = (
    <>
      <Button variant="outlined" onClick={handleClose}>
        Close
      </Button>
      <Button variant="contained" onClick={handleSubmit}>
        Add
      </Button>
    </>
  );

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Add Condo Unit"
      actions={actions}
      maxWidth="sm"
    >
      <div className="modal-form-grid">
        {/* Condo - Required */}
        <FormControl fullWidth required size="small">
          <InputLabel>Condo</InputLabel>
          <Select
            value={formData.condo}
            onChange={handleInputChange("condo")}
            label="Condo"
          >
            <MenuItem value="">-</MenuItem>
            <MenuItem value="oriental">Oriental KH</MenuItem>
            <MenuItem value="141">141 Apartment</MenuItem>
          </Select>
        </FormControl>

        {/* Unit & Floor Area - One Line */}
        <div className="modal-form-row modal-form-row--two-cols">
          <TextField
            fullWidth
            required
            size="small"
            label="Unit"
            value={formData.unit}
            onChange={handleInputChange("unit")}
          />
          <TextField
            fullWidth
            size="small"
            label="Floor Area"
            value={formData.floorArea}
            onChange={handleInputChange("floorArea")}
          />
        </div>

        {/* Parking Slot & Parking Slot Details - One Line */}
        <div className="modal-form-row modal-form-row--two-cols">
          <TextField
            fullWidth
            size="small"
            label="Parking Slot"
            value={formData.parkingSlot}
            onChange={handleInputChange("parkingSlot")}
          />
          <TextField
            fullWidth
            size="small"
            label="Parking Slot Details"
            value={formData.parkingSlotDetails}
            onChange={handleInputChange("parkingSlotDetails")}
          />
        </div>

        {/* Furnish Type - Required */}
        <FormControl fullWidth required size="small">
          <InputLabel>FurnishType</InputLabel>
          <Select
            value={formData.furnishType}
            onChange={handleInputChange("furnishType")}
            label="FurnishType"
          >
            <MenuItem value="">-</MenuItem>
            <MenuItem value="fully">Fully Furnished</MenuItem>
            <MenuItem value="semi">Semi Furnished</MenuItem>
            <MenuItem value="unfurnished">Unfurnished</MenuItem>
          </Select>
        </FormControl>

        {/* Unit Phone, Unit Leader & In-Charge - One Line */}
        <div className="modal-form-row modal-form-row--three-cols">
          <TextField
            fullWidth
            size="small"
            label="Unit Phone"
            value={formData.unitPhone}
            onChange={handleInputChange("unitPhone")}
          />
          <FormControl fullWidth size="small">
            <InputLabel>Unit Leader</InputLabel>
            <Select
              value={formData.unitLeader}
              onChange={handleInputChange("unitLeader")}
              label="Unit Leader"
            >
              <MenuItem value="">-</MenuItem>
              <MenuItem value="leader1">Leader 1</MenuItem>
              <MenuItem value="leader2">Leader 2</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth size="small">
            <InputLabel>In-Charge</InputLabel>
            <Select
              value={formData.inCharge}
              onChange={handleInputChange("inCharge")}
              label="In-Charge"
            >
              <MenuItem value="">-</MenuItem>
              <MenuItem value="person1">Person 1</MenuItem>
              <MenuItem value="person2">Person 2</MenuItem>
            </Select>
          </FormControl>
        </div>

        {/* Maid Name & Maid Number - One Line */}
        <div className="modal-form-row modal-form-row--two-cols">
          <TextField
            fullWidth
            size="small"
            label="Maid Name"
            value={formData.maidName}
            onChange={handleInputChange("maidName")}
          />
          <TextField
            fullWidth
            size="small"
            label="Maid Number"
            value={formData.maidNumber}
            onChange={handleInputChange("maidNumber")}
          />
        </div>

        {/* Allowance - Required */}
        <div className="modal-form-row modal-form-row--two-cols">
          <FormControl fullWidth required size="small">
            <InputLabel>Allowance</InputLabel>
            <Select
              value={formData.allowance}
              onChange={handleInputChange("allowance")}
              label="Allowance"
            >
              <MenuItem value="">-</MenuItem>
              <MenuItem value="yes">Yes</MenuItem>
              <MenuItem value="no">No</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            size="small"
            type="number"
            placeholder="0.00"
            value={formData.allowanceAmount || ""}
            onChange={handleInputChange("allowanceAmount")}
            inputProps={{ step: "0.01" }}
          />
        </div>

        {/* Rooms Table */}
        <div>
          <label className="modal-field-label">Rooms</label>
          <TableContainer component={Paper} className="modal-table-container">
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell className="modal-table-header">Name</TableCell>
                  <TableCell className="modal-table-header">Capacity</TableCell>
                  <TableCell className="modal-table-header modal-table-actions-cell">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rooms.map((room, index) => (
                  <TableRow key={index}>
                    <TableCell className="modal-table-cell">
                      <TextField
                        fullWidth
                        size="small"
                        value={room.name}
                        onChange={handleRoomChange(index, "name")}
                        placeholder="Room name"
                      />
                    </TableCell>
                    <TableCell className="modal-table-cell">
                      <TextField
                        fullWidth
                        size="small"
                        type="number"
                        value={room.capacity}
                        onChange={handleRoomChange(index, "capacity")}
                        inputProps={{ min: 0 }}
                      />
                    </TableCell>
                    <TableCell className="modal-table-cell">
                      <Button
                        size="small"
                        variant="text"
                        className="modal-action-button"
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        variant="text"
                        className="modal-action-button"
                        onClick={() => handleDeleteRoom(index)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Button
            variant="contained"
            onClick={handleAddRoom}
            fullWidth
          >
            + Add Room(s)
          </Button>
        </div>

        {/* Condo Company & Condo Sharing - One Line */}
        <div className="modal-form-row modal-form-row--two-cols">
          <FormControl fullWidth required size="small">
            <InputLabel>Condo Company</InputLabel>
            <Select
              value={formData.condoCompany}
              onChange={handleInputChange("condoCompany")}
              label="Condo Company"
            >
              <MenuItem value="">-</MenuItem>
              <MenuItem value="company1">Company 1</MenuItem>
              <MenuItem value="company2">Company 2</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth required size="small">
            <InputLabel>Condo Sharing</InputLabel>
            <Select
              value={formData.condoSharing}
              onChange={handleInputChange("condoSharing")}
              label="Condo Sharing"
            >
              <MenuItem value="">-</MenuItem>
              <MenuItem value="yes">Yes</MenuItem>
              <MenuItem value="no">No</MenuItem>
            </Select>
          </FormControl>
        </div>

        {/* Remarks - Moved to bottom */}
        <TextField
          fullWidth
          size="small"
          multiline
          rows={2}
          label="Remarks"
          value={formData.remarks}
          onChange={handleInputChange("remarks")}
        />
      </div>
    </Modal>
  );
}
