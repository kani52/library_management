const express = require("express");
const router = express.Router();
const pool = require("../config"); // Import MySQL connection from `config.js`

/* GET users listing. */
router.get("/", (req, res) => {
  res.send("respond with a resource");
});

/* Get all users */
router.get("/senddata", async (req, res) => {
  try {
    const [userdata] = await pool.query("SELECT * FROM users");
    res.json({
      status: 200,
      message: userdata,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
});

/* Add User */
router.post("/addUser", async (req, res) => {
  try {
    const { Email, Name, Password } = req.body;

    // Check if email already exists
    const [emailExist] = await pool.query("SELECT * FROM users WHERE Email = ?", [Email]);
    if (emailExist.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Insert new user
    await pool.query("INSERT INTO users (Name, Email, Password) VALUES (?, ?, ?)", [
      Name, Email, Password,
    ]);

    res.status(201).json({ message: "User Registered Successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
