import React, { useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Button, TextField, Paper } from "@mui/material";
import Navbar from "./Navbar";
import axios from "axios";
import { AllDataContext } from "../context/AllDataContext";

const BookDetails = () => {
  const { bookName } = useParams();
  const { bookData, saveReserved } = useContext(AllDataContext);
  const [name, setName] = useState("");
  const [studentID, setStudentID] = useState("");
  const [email, setEmail] = useState(""); // New state for email
  const [feedback, setFeedback] = useState("");
  const [days, setDays] = useState("");
  const [error, setError] = useState("");
  const URL1 = "http://localhost:9000/reserve/addreserve";
  const URL2 = "http://localhost:9000/reserve/decreaseAvailability";

  // Find selected book
  const selectedBook = bookData?.find(
    (book) =>
      book.Bookname.toLowerCase().replace(/\s+/g, "-") ===
      bookName.toLowerCase()
  );

  if (!selectedBook) {
    return (
      <Box sx={{ textAlign: "center", padding: "50px" }}>
        <Typography variant="h5" color="error">
          Book not found!
        </Typography>
      </Box>
    );
  }

  // Function to get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  // Function to calculate return date based on user input
  const calculateReturnDate = (days) => {
    const today = new Date();
    today.setDate(today.getDate() + parseInt(days));
    return today.toISOString().split("T")[0]; // Format: YYYY-MM-DD
  };

  const handleReserve = async () => {
    setError("");

    const duration = parseInt(days);

    // Validation: Ensure the number is between 1 and 6
    if (isNaN(duration) || duration < 1 || duration > 6) {
      setError("Please enter a duration between 1 and 6 days.");
      return;
    }

    const reserveDate = getTodayDate();
    const returnDate = calculateReturnDate(duration);

    try {
      const reserveData = {
        Name: name,
        StudentID: studentID,
        Email: email, // Include email in request
        Bookname: selectedBook.Bookname,
        Feedback: feedback,
        ReserveDate: reserveDate,
        ReturnDate: returnDate,
        Duration: duration,
      };

      // Send reservation request
      await axios.post(URL1, reserveData);

      // Update book availability
      await axios.put(URL2, { Bookname: selectedBook.Bookname });

      saveReserved({
        Bookname: selectedBook.Bookname,
        Author: selectedBook.Author,
        ReserveDate: reserveDate,
        ReturnDate: returnDate,
      });

      alert("Book Reserved Successfully!");
      setName("");
      setStudentID("");
      setEmail(""); // Reset email field
      setFeedback("");
      setDays("");
    } catch (error) {
      console.error("Error reserving book:", error);
      alert("Failed to reserve book.");
    }
  };

  return (
    <div>
      <Navbar />
      <Box
        sx={{
          padding: "20px",
          maxWidth: "800px",
          margin: "auto",
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          sx={{ color: "#007bff", marginBottom: "20px" }}
        >
          {selectedBook.Bookname}
        </Typography>
        <Typography variant="body1">
          <strong>Author:</strong> {selectedBook.Author}
        </Typography>
        <Typography variant="body1">
          <strong>Description:</strong> {selectedBook.Discription}
        </Typography>
        <Typography variant="body1">
          <strong>Availability:</strong>{" "}
          {selectedBook.Availability > 0
            ? selectedBook.Availability
            : "Unavailable"}
        </Typography>

        <Paper sx={{ padding: "20px", marginTop: "30px" }}>
          <Typography variant="h6" sx={{ color: "#007bff" }}>
            Reserve this book
          </Typography>

          <TextField
            label="Your Name"
            variant="outlined"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ marginBottom: "10px" }}
          />
          <TextField
            label="Student ID"
            variant="outlined"
            fullWidth
            value={studentID}
            onChange={(e) => setStudentID(e.target.value)}
            sx={{ marginBottom: "10px" }}
          />
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ marginBottom: "10px" }}
          />
          <TextField
            label="Feedback (Optional)"
            variant="outlined"
            fullWidth
            multiline
            rows={3}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            sx={{ marginBottom: "10px" }}
          />

          {/* Number of Days Input */}
          <TextField
            label="Number of Days (1-6)"
            type="number"
            fullWidth
            value={days}
            onChange={(e) => setDays(e.target.value)}
            sx={{ marginBottom: "10px" }}
          />
          {error && <Typography color="error">{error}</Typography>}

          {/* Auto-generated Reserve and Return Dates */}
          {days && !error && (
            <Typography variant="body2" sx={{ marginBottom: "10px" }}>
              <strong>Reserve Date:</strong> {getTodayDate()} <br />
              <strong>Return Date:</strong> {calculateReturnDate(days)}
            </Typography>
          )}

          {selectedBook.Availability > 0 ? (
            <Button variant="contained" color="primary" onClick={handleReserve}>
              Reserve Book
            </Button>
          ) : (
            <Button variant="contained" color="secondary" disabled>
              Book Unavailable
            </Button>
          )}
        </Paper>
      </Box>
    </div>
  );
};

export default BookDetails;
