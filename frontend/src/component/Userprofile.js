import React, { useContext, useEffect, useState } from "react";
import Navbar from "./Navbar";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Divider,
} from "@mui/material";
import { AllDataContext } from "../context/AllDataContext";

const UserProfile = () => {
  const { loginData, reservedBooks } = useContext(AllDataContext);
  const [localReservedBooks, setLocalReservedBooks] = useState([]);

  useEffect(() => {
    const storedBooks = JSON.parse(localStorage.getItem("reservedBooks")) || [];
    setLocalReservedBooks(storedBooks);
  }, []);

  const combinedBooks = [...reservedBooks, ...localReservedBooks];

  // Remove duplicates based on Bookname and ReserveDate
  const uniqueBooks = combinedBooks.filter(
    (book, index, self) =>
      index ===
      self.findIndex(
        (b) =>
          b.Bookname === book.Bookname && b.ReserveDate === book.ReserveDate
      )
  );

  return (
    <div>
      <Navbar />
      <Box sx={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
        <Typography
          variant="h4"
          align="center"
          sx={{ color: "#007bff", marginBottom: "20px" }}
        >
          User Profile
        </Typography>

        {loginData ? (
          <Paper sx={{ padding: "20px", marginBottom: "20px", boxShadow: 3 }}>
            <Typography variant="h6">Name: {loginData.Name}</Typography>
            <Typography variant="h6">Email: {loginData.Email}</Typography>
          </Paper>
        ) : (
          <Typography color="error" variant="body1" align="center">
            User data not found.
          </Typography>
        )}

        <Divider sx={{ margin: "20px 0" }} />

        <Typography variant="h5" sx={{ marginBottom: "10px" }}>
          Reserved Books
        </Typography>

        {uniqueBooks.length > 0 ? (
          <TableContainer component={Paper} sx={{ boxShadow: 3 }}>
            <Table>
              <TableHead sx={{ backgroundColor: "#007bff", color: "white" }}>
                <TableRow>
                  <TableCell>#</TableCell>
                  <TableCell>Book Name</TableCell>
                  <TableCell>Author</TableCell>
                  <TableCell>Reserve Date</TableCell>
                  <TableCell>Return Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {uniqueBooks.map((book, index) => (
                  <TableRow key={index}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{book.Bookname}</TableCell>
                    <TableCell>{book.Author}</TableCell>
                    <TableCell>
                      {new Date(book.ReserveDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {new Date(book.ReturnDate).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography>No reserved books found.</Typography>
        )}
      </Box>
    </div>
  );
};

export default UserProfile;
