import * as React from "react";
import { Box, Drawer, IconButton, Typography, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import { useSelector, useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  decreaseQty,
  increaseQty,
  removeItem,
  updateCartItem,
  deleteCartItem,
} from "../../redux/cart/cartItemSlice";
import { setOpen } from "../../redux/cart/drawerSlice";

export default function Cart() {
  const cartItem = useSelector((state) => state.cartItem.cartItem);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const open = useSelector((state) => state.drawer.open);
  const location = useLocation();

  const toggleDrawer = (value) => () => {
    dispatch(setOpen(value));
  };

  const handleBuyNow = () => {
    navigate("/checkout");
  };

  useEffect(() => {
    dispatch(setOpen(false));
  }, [location.pathname, dispatch]);

  const total = cartItem?.reduce((acc, item) => acc + item.price * item.qty, 0);
  return (
    <div>
      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <Box
          sx={{
            width: "40vw",
            minWidth: "320px",
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px",
              borderBottom: "1px solid #ddd",
            }}
          >
            <Typography variant="h6">🛒 Cart</Typography>
            <IconButton onClick={toggleDrawer(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Box sx={{ flex: 1, overflowY: "auto", padding: "10px" }}>
            {cartItem.length === 0 ? (
              <Typography>No items in cart</Typography>
            ) : (
              cartItem.map((item) => (
                <Box
                  key={item._id}
                  sx={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "15px",
                    borderBottom: "1px solid #eee",
                    paddingBottom: "10px",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: "80px", height: "80px" }}
                  />

                  <Box sx={{ flex: 1 }}>
                    <Typography>{item.title}</Typography>
                    <Typography>₹{item.price}</Typography>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                        marginTop: "5px",
                      }}
                    >
                      <IconButton
                        onClick={() => {
                          if (item.qty > 1) {
                            const newQty = item.qty - 1;
                            dispatch(decreaseQty(item._id));
                            dispatch(
                              updateCartItem({
                                id: item._id,
                                qty: newQty,
                              }),
                            );
                          }
                        }}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Typography>{item.qty}</Typography>

                      <IconButton
                        onClick={() => {
                          const newQty = item.qty + 1;
                          dispatch(increaseQty(item._id));
                          dispatch(
                            updateCartItem({
                              id: item._id,
                              qty: newQty,
                            }),
                          );
                        }}
                      >
                        <AddIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  <IconButton
                    onClick={() => {
                      dispatch(removeItem(item._id));
                      dispatch(deleteCartItem(item._id));
                    }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              ))
            )}
          </Box>

          <Box
            sx={{
              padding: "16px",
              borderTop: "1px solid #ddd",
            }}
          >
            <Typography variant="h6">Total: ₹{total.toFixed(2)}</Typography>

            <Button
              variant="contained"
              fullWidth
              onClick={handleBuyNow}
              disabled={cartItem.length === 0}
              sx={{
                marginTop: "10px",
                background: "linear-gradient(135deg, #111827, #374151)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              Buy Now
            </Button>
          </Box>
        </Box>
      </Drawer>
    </div>
  );
}
