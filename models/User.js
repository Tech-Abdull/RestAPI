// models/User.js
const mongoose = require("mongoose");

// Define the User schema (blueprint for users)
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // field is mandatory
  },
  email: {
    type: String,
    required: true,
    unique: true, // prevent duplicate emails
  },
  age: {
    type: Number,
    required: true,
  },
});

// Export the model to use it in server.js
module.exports = mongoose.model("User", UserSchema);
