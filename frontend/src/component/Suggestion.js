import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

const Suggestion = () => {
  const [formData, setFormData] = useState({
    userId: "USER_ID_HERE",
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const URL = "http://localhost:9000/suggest/add";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("All fields are required");
      return;
    }
    try {
      const response = await axios.post(URL, formData);
      alert(response.data.message);
      setFormData({
        userId: "USER_ID_HERE",
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      alert("Error submitting suggestion");
    }
  };

  return (
    <div>
      <Navbar />
      <Box
        sx={{
          maxWidth: 600,
          margin: "auto",
          padding: "20px",
          backgroundColor: "#f4f6f8",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography variant="h4" sx={{ textAlign: "center", color: "#007bff" }}>
          Submit Your Suggestion
        </Typography>
        <Paper sx={{ padding: "20px", marginTop: "20px" }}>
          <form onSubmit={handleSubmit}>
            <TextField
              name="name"
              label="Your Name"
              variant="outlined"
              fullWidth
              value={formData.name}
              onChange={handleChange}
              sx={{ marginBottom: "15px" }}
              required
            />
            <TextField
              name="email"
              label="Your Email"
              variant="outlined"
              fullWidth
              value={formData.email}
              onChange={handleChange}
              sx={{ marginBottom: "15px" }}
              required
            />
            <TextField
              name="message"
              label="Enter your suggestion"
              variant="outlined"
              fullWidth
              multiline
              rows={4}
              value={formData.message}
              onChange={handleChange}
              sx={{ marginBottom: "15px" }}
              required
            />
            <Box sx={{ textAlign: "center" }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{
                  padding: "10px 20px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  backgroundColor: "#007bff",
                  "&:hover": { backgroundColor: "#0056b3" },
                }}
              >
                Submit
              </Button>
            </Box>
          </form>
        </Paper>
      </Box>
    </div>
  );
};

export default Suggestion;
