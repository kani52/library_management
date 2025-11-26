import React from "react";
import { useParams, Link } from "react-router-dom";
import { Box, Typography, List, ListItem, Paper } from "@mui/material"; // Import MUI components
import Navbar from "./Navbar";

const InstitutionCourses = () => {
  const { institution } = useParams(); // Get the institution from the URL

  const coursesData = {
    engineering: ["CSE", "IT", "ECE", "Mechanical", "Electronics"],
    pharmacy: ["Pharmaceutics", "Pharmacology"],
    nursing: ["Nursing Fundamentals", "Clinical Nursing"],
    ahs: ["Clinical Laboratory Sciences", "Radiology and Imaging"],
    "health-inspector": ["Public Health", "Sanitation"],
  };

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
          {institution.replace(/-/g, " ").toUpperCase()} Courses
        </Typography>

        <List sx={{ padding: 0 }}>
          {coursesData[institution]?.length > 0 ? (
            coursesData[institution].map((course, index) => (
              <ListItem
                key={index}
                component={Paper}
                sx={{
                  padding: "15px",
                  marginBottom: "10px",
                  backgroundColor: "rgb(236, 242, 243)",
                  borderRadius: "4px",
                  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.05)",
                  textAlign: "center",
                  transition: "background-color 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#96c7f8",
                    color: "rgb(236, 236, 244)",
                  },
                }}
              >
                <Link
                  to={`/courses/${institution}/${course
                    .toLowerCase()
                    .replace(/ /g, "-")}`}
                  style={{
                    textDecoration: "none",
                    color: "#007bff",
                    fontSize: "18px",
                  }}
                >
                  {course}
                </Link>
              </ListItem>
            ))
          ) : (
            <ListItem>
              <Typography variant="body1" align="center">
                No courses available.
              </Typography>
            </ListItem>
          )}
        </List>
      </Box>
    </div>
  );
};

export default InstitutionCourses;
