import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Adminlogin = () => {
  const [logData, setLogData] = useState({
    Name: "",
    Password: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setLogData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const URL = "http://localhost:9000/adminlog/logadmin";
  const data = {
    Name: logData.Name,
    Password: logData.Password,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(URL, data)
      .then((response) => {
        console.log(response.data);

        if (response.status === 200) {
          navigate("/admin"); // Redirect on success
        } else {
          alert(response.data.message); // Show error message from backend
        }
      })
      .catch((error) => {
        console.log(error);
        if (error.response) {
          alert(error.response.data.message || "Something went wrong");
        } else {
          alert("Server not responding");
        }
      });
  };
  return (
    <div>
      <h1>Sri Shanmuga College Of Engineering and technology</h1>
      <h2>Library Management</h2>
      <h3>Admin Login</h3>
      <form>
        <label>Name:</label>
        <input
          type="text"
          name="Name"
          onChange={handleChange}
          placeholder="Enter your username"
          required
        />
        <br />
        <br />
        <label>Password:</label>
        <input
          type="password"
          name="Password"
          onChange={handleChange}
          placeholder="Enter your password"
          required
        />
        <br />
        <br />
        <button onClick={handleSubmit}>Login</button>
      </form>
    </div>
  );
};

export default Adminlogin;
