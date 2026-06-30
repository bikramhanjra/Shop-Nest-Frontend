import React from "react";
import {
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Box,
} from "@mui/material";

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    color: "black",

    "& fieldset": {
      borderColor: "#bdbdbd",
    },

    "&:hover fieldset": {
      borderColor: "black",
    },

    "&.Mui-focused fieldset": {
      borderColor: "black",
      borderWidth: "2px",
    },
  },

  "& .MuiInputLabel-root": {
    color: "black",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "black",
  },

  "& .MuiSelect-select": {
    color: "black",
  },
};

function AddressForm({ address, handleChange}) {
  return (
    <Box className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <TextField
        label="First Name"
        name="firstName"
        value={address.firstName || ""}
        onChange={handleChange}
        sx={inputStyle}
        fullWidth
      />

      <TextField
        label="Last Name"
        name="lastName"
        value={address.lastName || ""}
        onChange={handleChange}
        sx={inputStyle}
        fullWidth
      />

      <TextField
        label="Email"
        name="email"
        value={address.email || ""}
        onChange={handleChange}
        sx={inputStyle}
        fullWidth
      />

      <TextField
        label="Address"
        name="address"
        value={address.address || ""}
        onChange={handleChange}
        sx={inputStyle}
        fullWidth
      />

      <TextField
        label="City"
        name="city"
        value={address.city || ""}
        onChange={handleChange}
        sx={inputStyle}
        fullWidth
      />

      <FormControl fullWidth sx={inputStyle}>
        <InputLabel id="state-label">State</InputLabel>
        <Select
          labelId="state-label"
          name="state"
          value={address.state || ""}
          label="State"
          onChange={handleChange}
        >
          <MenuItem value="Andhra Pradesh">Andhra Pradesh</MenuItem>
          <MenuItem value="Arunachal Pradesh">Arunachal Pradesh</MenuItem>
          <MenuItem value="Assam">Assam</MenuItem>
          <MenuItem value="Bihar">Bihar</MenuItem>
          <MenuItem value="Chhattisgarh">Chhattisgarh</MenuItem>
          <MenuItem value="Goa">Goa</MenuItem>
          <MenuItem value="Gujarat">Gujarat</MenuItem>
          <MenuItem value="Haryana">Haryana</MenuItem>
          <MenuItem value="Himachal Pradesh">Himachal Pradesh</MenuItem>
          <MenuItem value="Jharkhand">Jharkhand</MenuItem>
          <MenuItem value="Karnataka">Karnataka</MenuItem>
          <MenuItem value="Kerala">Kerala</MenuItem>
          <MenuItem value="Madhya Pradesh">Madhya Pradesh</MenuItem>
          <MenuItem value="Maharashtra">Maharashtra</MenuItem>
          <MenuItem value="Manipur">Manipur</MenuItem>
          <MenuItem value="Meghalaya">Meghalaya</MenuItem>
          <MenuItem value="Mizoram">Mizoram</MenuItem>
          <MenuItem value="Nagaland">Nagaland</MenuItem>
          <MenuItem value="Odisha">Odisha</MenuItem>
          <MenuItem value="Punjab">Punjab</MenuItem>
          <MenuItem value="Rajasthan">Rajasthan</MenuItem>
          <MenuItem value="Sikkim">Sikkim</MenuItem>
          <MenuItem value="Tamil Nadu">Tamil Nadu</MenuItem>
          <MenuItem value="Telangana">Telangana</MenuItem>
          <MenuItem value="Tripura">Tripura</MenuItem>
          <MenuItem value="Uttar Pradesh">Uttar Pradesh</MenuItem>
          <MenuItem value="Uttarakhand">Uttarakhand</MenuItem>
          <MenuItem value="West Bengal">West Bengal</MenuItem>
        </Select>
      </FormControl>

      <FormControl fullWidth sx={inputStyle}>
        <InputLabel id="country-label">Country</InputLabel>
        <Select
          labelId="country-label"
          name="country"
          value={address.country || ""}
          label="Country"
          onChange={handleChange}
        >
          <MenuItem value="India">India</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label="PostCode"
        name="postCode"
        value={address.postCode || ""}
        onChange={handleChange}
        type="number"
        sx={inputStyle}
        fullWidth
      />

      <Box className="flex gap-2 items-center md:col-span-2">
        <FormControl sx={inputStyle} style={{minWidth: 120}}>
          <InputLabel id="code-label">Code</InputLabel>
          <Select
            labelId="code-label"
            name="phoneCode"
            value={address.phoneCode}
            label="Code"
            onChange={handleChange}
          >
            <MenuItem value="+91">+91</MenuItem>
            <MenuItem value="+1">+1</MenuItem>
            <MenuItem value="+44">+44</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Phone Number"
          name="phoneNumber"
          value={address.phoneNumber || ""}
          onChange={handleChange}
          type="tel"
          sx={inputStyle}
          fullWidth
        />
      </Box>
    </Box>
  );
}

export default AddressForm;
