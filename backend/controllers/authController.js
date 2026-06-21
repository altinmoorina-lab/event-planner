const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

const authController = {
  // REGISTER
  register: (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Hash the password
    const hashedPassword = bcrypt.hashSync(password, 10);

    // Save user in MySQL
    User.create(name, email, hashedPassword, (err, result) => {
      if (err) return res.status(500).json({ message: err });
      res.status(201).json({ message: "User registered successfully" });
    });
  },

  // LOGIN
  login: (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "All fields required" });

    // Find user by email
    User.findByEmail(email, (err, results) => {
      if (err) return res.status(500).json({ message: err });
      if (!results.length) return res.status(404).json({ message: "User not found" });

      const user = results[0];
      const isMatch = bcrypt.compareSync(password, user.password);
      if (!isMatch) return res.status(401).json({ message: "Incorrect password" });

      res.status(200).json({ 
        message: "Login successful", 
        user: { id: user.id, name: user.name, email: user.email } 
      });
    });
  }
};

module.exports = authController;