import {
  Box,
  Button,
  CssBaseline,
  FormControl,
  FormLabel,
  Link,
  TextField,
  Typography,
  Card,
  Stack,
} from "@mui/material";
import { useEffect } from "react";
import "../style/Auth.css";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { snackbarOpen, snackbarClose } from "../redux/user/snackbarSlice";
import Snackbar from "@mui/material/Snackbar";
import { userSignup, resetUser } from "../redux/user/signupSlice";
import api from "../api/axiosInstance";
import img from "../images/grey-purple.png";

export default function SignIn() {
  const inputStyle = {
    input: { color: "white" },
    "& .MuiInputBase-input::placeholder": {
      color: "white",
      opacity: 0.7,
    },
    "& .MuiOutlinedInput-root": {
      "& fieldset": { borderColor: "white" },
      "&:hover fieldset": { borderColor: "white" },
      "&.Mui-focused fieldset": { borderColor: "white" },
    },
  };
  const user = useSelector((state) => state.signup.user);
  const snackbar = useSelector((state) => state.snackbar.snackbar);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/");
    }
  });

  const handleOpen = (message) => {
    dispatch(snackbarOpen({ message: message }));
  };

  const handleClose = () => {
    dispatch(snackbarClose());
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(userSignup({ name: name, value: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/user", user);
      const data = await res.data;
      console.log("this is data", data);
      if (data.success === true) {
        handleOpen("User Added");
        setTimeout(() => {
          navigate("/");
        }, 2000);
      }
      dispatch(resetUser());
    } catch (err) {
      console.log("this ir errorData", err);
      if (err?.errors) {
        handleOpen(err.errors[0].msg);
      } else {
        handleOpen("Something went Wrong");
      }
    }
  };
  return (
    <>
      <CssBaseline />
      <Stack
        alignItems="center"
        justifyContent="center"
        className="auth"
        sx={{ minHeight: "100vh", backgroundImage: `url(${img})` }}
      >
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
        <Card
          className="cards"
          sx={{
            p: 4,
            width: "100%",
            maxWidth: 400,
            boxShadow: 3,
            backgroundImage: `url(${img})`,
          }}
        >
          <Typography
            component="h1"
            variant="h5"
            sx={{ textAlign: "center", mb: 2 }}
          >
            Sign Up
          </Typography>

          <Box
            component="form"
            noValidate
            onSubmit={handleSubmit}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <FormControl>
              <FormLabel htmlFor="name" className="form">
                Name
              </FormLabel>
              <TextField
                id="name"
                type="name"
                name="name"
                sx={inputStyle}
                value={user.name}
                onChange={handleChange}
                placeholder="abc"
                fullWidth
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="email" className="form">
                Email
              </FormLabel>
              <TextField
                id="email"
                type="email"
                name="email"
                sx={inputStyle}
                value={user.email}
                onChange={handleChange}
                placeholder="your@email.com"
                fullWidth
              />
            </FormControl>

            <FormControl>
              <FormLabel htmlFor="password" className="form">
                Password
              </FormLabel>
              <TextField
                id="password"
                type="password"
                name="password"
                sx={inputStyle}
                value={user.password}
                onChange={handleChange}
                placeholder="••••••"
                fullWidth
              />
            </FormControl>

            <Button type="submit" variant="contained" className="btn" fullWidth>
              Sign Up
            </Button>

            <Typography sx={{ textAlign: "center", mt: 1 }}>
              Alrealy have an account?{" "}
              <Link href="/" variant="body2">
                Login
              </Link>
            </Typography>
          </Box>
        </Card>
      </Stack>
    </>
  );
}
