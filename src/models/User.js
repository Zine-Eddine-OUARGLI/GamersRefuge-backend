const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed
  role: {
    type: String,
    enum: ["admin", "seller", "customer"],
    default: "customer",
  },
  createdAt: { type: Date, default: Date.now },
  address: { type: String, default: "" },
});

module.exports = mongoose.model("User", userSchema);
