const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const EmployeeModel = require('./models/Employee')
const bcrypt = require('bcrypt')

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/employee");

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  EmployeeModel.findOne({ email })
    .then(user => {
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "No registered user.Please signup to continue"
        });
      }

      bcrypt.compare(password, user.password, (err, match) => {
        if (match) {
          return res.json({
            success: true,
            message: "Login successful!"
          });
        } else {

          return res.status(401).json({
            success: false,
            message: "Incorrect password"
          });
        }
      });
    })
    .catch(err => {
      return res.status(500).json({
        success: false,
        message: "Server error"
      });
    });
});
app.post('/register', (req, res) => {
    const {name, email, password} = req.body;

    bcrypt.hash(password, 10)
    .then(hash => {
        EmployeeModel.create({name, email, password: hash})
        .then(() => res.json({ success: true, message: "User registered successfully!" }))
        .catch(err => res.status(400).json({ success: false, message: "Registration failed", error: err }));
    })
});

app.listen(3001, () => {
    console.log("server is running")
})