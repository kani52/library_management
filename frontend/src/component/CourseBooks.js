import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, List, ListItem, Paper } from "@mui/material";
import Navbar from "./Navbar";
import { AllDataContext } from "../context/AllDataContext";

const CourseBooks = () => {
  const { institution, course } = useParams();
  const { bookData } = useContext(AllDataContext);
  const navigate = useNavigate(); // Initialize navigate function
  
  // Filter books based on selected institution and course
  const books = bookData?.filter(
    (book) => book.Department?.toLowerCase().replace(/\s+/g, "-") === course
  ) || [];

  return (
    <div>
      <Navbar />
      <Box
        sx={{
          padding: "20px",
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          sx={{ color: "#007bff", marginBottom: "20px" }}
        >
          {course ? course.replace(/-/g, " ").toUpperCase() : "Books"}
        </Typography>

        <List sx={{ padding: 0 }}>
          {books.length > 0 ? (
            books.map((book) => (
              <ListItem
                key={book.Bookid}
                component={Paper}
                sx={{
                  padding: "15px",
                  marginBottom: "10px",
                  backgroundColor: "white",
                  borderRadius: "4px",
                  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.05)",
                  textAlign: "center",
                  fontSize: "18px",
                  color: "#333",
                  cursor: "pointer",
                  transition: "background-color 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#9ec4eb",
                    color: "white",
                  },
                }}
                onClick={() => navigate(`/book-details/${book.Bookname.replace(/\s+/g, "-").toLowerCase()}`)}
              >
                {book.Bookname}
              </ListItem>
            ))
          ) : (
            <ListItem>
              <Typography variant="body1" align="center">
                No books available for this course.
              </Typography>
            </ListItem>
          )}
        </List>
      </Box>
    </div>
  );
};

export default CourseBooks;
