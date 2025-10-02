import { useState } from "react";
import { Container, Box, Typography, TextField, Button } from "@mui/material";
import api from "../API/api";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../Redux/slices/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/Auth/Login", { 
        Email: email, 
        Password: password, 
        RememberMe: false 
      });
      setMessage("✅ Login successful!");
      console.log("Response:", res.data);
      dispatch(loginSuccess({ role: res.data.role }));
      if (res.data.role === "Admin") {
        navigate("/admin");
      } else if (res.data.role === "Manager") {
        navigate("/manager");
      } else {
        navigate("/UserPage");
      }
    } catch (err) {
      console.error("Login failed", err);
      alert("Invalid credentials");
    }
  };

  return (
    <Container maxWidth="sm" className="min-h-screen flex items-center justify-center bg-gray-100">
      <Box className="w-full max-w-sm bg-white rounded shadow p-6">
        <Typography variant="h6" className="font-semibold">
          Welcome Back!
        </Typography>
        <Typography variant="body2" className="text-gray-500 mt-1">
          Please sign in to your account
        </Typography>

        <Box component="form" onSubmit={handleLogin} className="mt-4">
          <TextField
            fullWidth
            margin="normal"
            label="Username"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Box className="mt-2 flex items-center justify-between">
            <Button type="submit" variant="contained" className="!bg-blue-600 hover:!bg-blue-700 normal-case">
              Sign In
            </Button>
          </Box>
        </Box>

        <div className="mt-4 text-sm text-center">
          New here?{" "}
          <a href="/signup" className="text-blue-600 hover:underline">
            Create an account
          </a>
        </div>

        <p className="text-center text-sm text-gray-600 mt-3">{message}</p>
      </Box>
    </Container>
  );
}
