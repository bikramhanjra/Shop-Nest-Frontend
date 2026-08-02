import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCart } from "../../redux/cart/cartItemSlice";
import AddressForm from "./AddressForm";

import { setAddress } from "../../redux/address/addressSlice";
import { snackbarOpen } from "../../redux/user/snackbarSlice";
import api from "../../api/axiosInstance";

function CheckoutPage() {
  const products = useSelector((state) => state.cartItem.cartItem) || [];
  const address = useSelector((state) => state.address.address);
  const dispatch = useDispatch();

  const subtotal = products?.reduce((acc, p) => acc + p.price * p.qty, 0) || 0;

  const gst = subtotal * 0.18;
  const total = subtotal + gst + 200;

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setAddress({ name, value }));
  };

  const handleOpen = (msg) => dispatch(snackbarOpen({ message: msg }));

  const handleAddress = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/address/add", address);

      if (res.data.success) {
        handleOpen(res.data.message);
        await initiatePayment();
      }
    } catch (err) {
      console.log("error", err);
      if (err?.errors) {
        handleOpen(err.errors[0].msg);
      } else {
        handleOpen(err.message);
      }
    }
  };

  const initiatePayment = async () => {
    try {
      const res = await api.post("/payment/initiate", {
        amount: total.toFixed(2),
        shippingAddress: address,
        productDetails: products,
      });

      const paymentData = res.data.paymentData;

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
    } catch (err) {
      handleOpen("Payment failed");
    }
  };

  return (
    <div className="bg-white min-h-screen flex justify-center">
      <div className="max-w-6xl w-full mx-auto p-6">
        <h1 className="text-3xl font-semibold text-center mb-4">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 border border-black p-6 rounded">
            <h2 className="text-2xl font-semibold mb-4">Shipping Address</h2>

            <AddressForm address={address} handleChange={handleChange} />

            <button
              onClick={handleAddress}
              className="mt-4 w-full text-white py-3 rounded"
              style={{
                background: "linear-gradient(135deg, #111827, #374151)",
              }}
            >
              Continue to Payment
            </button>
          </div>

          <div className="bg-white border border-black rounded-lg p-6 flex flex-col">
            <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>

            <div className="max-h-[220px] overflow-y-auto pr-2">
              {products.map((item) => (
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
                      <p className="font-medium">{item.title}</p>

                      <p className="text-sm text-gray-500">₹{item.price}</p>
                    </div>
                  </div>

                  <span className="border border-black px-3 py-1 rounded text-sm">
                    Qty: {item.qty}
                  </span>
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

            <div className="mt-4 p-3 border border-black rounded flex justify-between font-semibold">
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
