import { useState } from "react";
import { Container, Box, Typography, TextField, Button } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import api from "../API/api";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match");
      return;
    }
    if (!accepted) {
      setMessage("❌ Please accept terms & conditions");
      return;
    }
    try {
      await api.post("/Users/guests", { 
        Name: name, 
        Email: email, 
        Password: password, 
        Phone: phone 
      });
      setMessage("✅ Account created. You can login now.");
      setTimeout(() => navigate("/login"), 1000);
    } catch (e) {
      console.error(e);
      setMessage("❌ Failed to create account");
    }
  };

  return (
    <Container maxWidth="sm" className="min-h-screen flex items-center justify-center bg-blue-600">
      <Box className="w-full max-w-sm bg-white rounded shadow p-6">
        <Typography variant="h6" className="font-semibold">
          Registration
        </Typography>
        <Box component="form" onSubmit={handleSubmit} className="mt-3">
          <TextField
            fullWidth
            margin="normal"
            label="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            type="email"
            label="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            type="password"
            label="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            type="password"
            label="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Phone (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <Box className="mt-2 flex items-center gap-2">
            <input
              id="terms"
              type="checkbox"
              className="h-4 w-4"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            <label htmlFor="terms" className="text-sm text-gray-700">
              I accept all terms & conditions
            </label>
          </Box>

          <Button type="submit" fullWidth variant="contained" className="mt-4 !bg-blue-600 hover:!bg-blue-700 normal-case">
            Register Now
          </Button>
        </Box>

        <div className="mt-3 text-sm text-center text-gray-700">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            login now
          </Link>
        </div>

        <p className="text-center text-sm text-gray-600 mt-3">{message}</p>
      </Box>
    </Container>
  );
}
