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
import { userLogin } from "../redux/user/loginSlice";
import { snackbarOpen } from "../redux/user/snackbarSlice";
import api from "../api/axiosInstance";
import img from "../images/login.jpg";
import { addRole } from "../redux/user/roleSlice";

export default function Login() {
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
  const user = useSelector((state) => state.login.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/");
    }
  });

  const handleOpen = (message) => {
    dispatch(snackbarOpen({ message: message }));
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(userLogin({ name: name, value: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/user/login", user);
      const userRes = res.data;
      if (userRes.success === true) {
        localStorage.setItem("token", userRes.data);
        if (userRes.role === "admin") {
          navigate("/adminPanel")
          localStorage.setItem("role", userRes.role)
          dispatch(addRole(userRes.role))
        } else {
          navigate("/");
        }
      }
    } catch (err) {
      if (err?.errors) {
        handleOpen(err.errors[0].msg);
      } else if (err.message) {
        handleOpen(err.message);
      } else {
        handleOpen("something went wrong");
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
            Login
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

            <Button className="btn" type="submit" variant="contained" fullWidth>
              Log In
            </Button>

            <Typography sx={{ textAlign: "center", mt: 1 }}>
              Don’t have an account?{" "}
              <Link href="/signup" variant="body">
                Sign up
              </Link>
            </Typography>
          </Box>
        </Card>
      </Stack>
    </>
  );
}
