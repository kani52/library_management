import React, { useEffect, useState } from "react";
import Adminnav from "./Adminnav";
import axios from "axios";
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
  CircularProgress,
 
} from "@mui/material";

const Memberslist = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:9000/users/senddata");
        setMembers(res.data.message);
        setLoading(false); // Set loading to false when data is fetched
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Runs only once when the component mounts

  return (
    <div>
      <Adminnav />
      <Box sx={{ padding: "20px", maxWidth: "1200px", margin: "auto" }}>
        <Typography
          variant="h4"
          align="center"
          sx={{ color: "#007bff", marginBottom: "20px" }}
        >
          Members List
        </Typography>

        {loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: "50px",
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer
            component={Paper}
            sx={{ boxShadow: 3, marginTop: "20px" }}
          >
            <Table sx={{ minWidth: 650 }} aria-label="members table">
              <TableHead>
                <TableRow sx={{ backgroundColor: "#007bff", color: "white" }}>
                  <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                    Name
                  </TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                    Email
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {members.map((member, index) => (
                  <TableRow key={index}>
                    <TableCell>{member.Name}</TableCell>
                    <TableCell>{member.Email}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </div>
  );
};

export default Memberslist;
