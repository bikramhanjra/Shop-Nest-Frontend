import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCart } from "../redux/cart/cartItemSlice";

import {
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Box,
} from "@mui/material";
import { setAddress } from "../redux/address/addressSlice";
import { snackbarOpen, snackbarClose } from "../redux/user/snackbarSlice";
import Snackbar from "@mui/material/Snackbar";
import api from "../api/axiosInstance";

function CheckoutPage() {
  const products = useSelector((state) => state.cartItem.cartItem) || [];
  const address = useSelector((state) => state.address.address);
  const snackbar = useSelector((state) => state.snackbar.snackbar);
  const dispatch = useDispatch();
  const subtotal =
    products?.reduce((acc, product) => acc + product.price * product.qty, 0) ||
    0;

  const gst = subtotal * 0.18;
  const total = subtotal + gst + 200;

  const productDetails = products?.map((item) => ({
    productId: item.productId,
    title: item.title,
    price: item.price,
    qty: item.qty,
    image: item.image,
  }));

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const handleOpen = (message) => {
    dispatch(snackbarOpen({ message: message }));
  };

  const handleClose = () => {
    dispatch(snackbarClose());
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setAddress({ name: name, value: value }));
  };

  const handleAddress = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/address/add", address);
      const data = response.data;

      if (data.success === true) {
        handleOpen(data.message);
        await initiatePayment();
      }
    } catch (err) {
      if (err?.errors) {
        handleOpen(err.errors[0].msg);
      } else {
        handleOpen("Something went Wrong");
      }
    }
  };

 const initiatePayment = async () => {
  try {
    const response = await api.post("/payment/initiate", {
      amount: total.toFixed(2),
      shippingAddress: address,
      productDetails,
    });

    const paymentData = response.data.paymentData;

    const form = document.createElement("form");
    form.method = "POST";
    form.action = "https://test.payu.in/_payment";

    Object.entries(paymentData).forEach(([key, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  } catch (error) {
    handleOpen("Payment Initiation Failed, Try Again");
  }
};

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      "&.Mui-focused fieldset": {
        borderColor: "black",
      },
    },
    "& label.Mui-focused": {
      color: "black",
    },
  };

  return (
    <div className="bg-white min-h-screen flex justify-center">
      <div className="max-w-6xl w-full mx-auto p-6">
        <Snackbar
          anchorOrigin={{
            vertical: snackbar.vertical,
            horizontal: snackbar.horizontal,
          }}
          open={snackbar.open}
          onClose={handleClose}
          message={snackbar.message}
          key={snackbar.vertical + snackbar.horizontal}
          autoHideDuration={5000}
        />
        <h1 className="text-3xl font-semibold mb-4 text-center">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border border-black rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold">Shipping Address</h2>
              <span className="text-sm text-gray-500">Step 1 of 3</span>
            </div>

            <Box className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="First Name"
                sx={inputStyle}
                type="text"
                name="firstName"
                value={address.firstName}
                onChange={handleChange}
                fullWidth
              />
              <TextField
                label="Last Name"
                name="lastName"
                value={address.lastName}
                onChange={handleChange}
                sx={inputStyle}
                type="text"
                fullWidth
              />

              <TextField
                label="Email"
                name="email"
                value={address.email}
                onChange={handleChange}
                sx={inputStyle}
                fullWidth
              />

              <TextField
                label="Address"
                name="address"
                value={address.address}
                onChange={handleChange}
                sx={inputStyle}
                fullWidth
              />

              <TextField
                label="City"
                sx={inputStyle}
                onChange={handleChange}
                type="text"
                name="city"
                value={address.city}
                fullWidth
              />

              <FormControl fullWidth sx={inputStyle}>
                <InputLabel>State</InputLabel>
                <Select
                  label="State"
                  defaultValue=""
                  name="state"
                  value={address.state}
                  onChange={handleChange}
                >
                  <MenuItem value="Andhra Pradesh">Andhra Pradesh</MenuItem>
                  <MenuItem value="Arunachal Pradesh">
                    Arunachal Pradesh
                  </MenuItem>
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

              <Box className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormControl sx={inputStyle} fullWidth>
                  <InputLabel>Country</InputLabel>
                  <Select
                    label="country"
                    name="country"
                    value={address.country}
                    onChange={handleChange}
                    defaultValue=""
                  >
                    <MenuItem value="India">India</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  label="PostCode"
                  name="postCode"
                  value={address.postCode}
                  onChange={handleChange}
                  type="number"
                  sx={inputStyle}
                  fullWidth
                />
              </Box>

              <Box className="flex gap-2 items-center md:col-span-2">
                <Box sx={{ minWidth: 120 }}>
                  <FormControl sx={inputStyle} fullWidth>
                    <InputLabel>Code</InputLabel>
                    <Select
                      label="code"
                      name="phoneCode"
                      value={address.phoneCode || "+91"}
                      onChange={handleChange}
                    >
                      <MenuItem value="+91">+91</MenuItem>
                      <MenuItem value="+1">+1</MenuItem>
                      <MenuItem value="+44">+44</MenuItem>
                    </Select>
                  </FormControl>
                </Box>

                <TextField
                  label="Phone Number"
                  name="phoneNumber"
                  value={address.phoneNumber}
                  onChange={handleChange}
                  type="tel"
                  sx={inputStyle}
                  fullWidth
                />
              </Box>
            </Box>

            <button
              className="mt-4 w-full bg-black text-white py-3 rounded text-base transition duration-200 hover:bg-blue-600"
              onClick={handleAddress}
            >
              Continue to Payment
            </button>
          </div>

          <div className="bg-white border border-black rounded-lg p-6 flex flex-col min-h-[250px] max-h-[590px]">
            <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>

            <div className="overflow-y-auto flex-1 pr-2">
              {products?.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between items-center mb-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt="product"
                      className="w-14 h-14 rounded border"
                    />
                    <div>
                      <p className="text-base font-medium">{item.title}</p>
                      <p className="text-sm text-gray-500">₹{item.price}</p>
                    </div>
                  </div>

                  <p className="text-sm border border-black px-3 py-1 rounded">
                    Qty:{item.qty}
                  </p>
                </div>
              ))}
            </div>

            <hr className="my-4 border-black" />

            <div className="space-y-2 text-base">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹200</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>18%</span>
              </div>
            </div>

            <div className="mt-4 p-3 border border-black rounded flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
