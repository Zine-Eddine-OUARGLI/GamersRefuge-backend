const mongoose = require("mongoose");

const specSchema = new mongoose.Schema(
  {
    key: String,
    value: String,
  },
  { _id: false }
);

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, // e.g., "GPU", "PC", "Merch", "GiftCard", "Chair"
  brand: String,
  specs: [specSchema], // array of { key, value } pairs for flexible specs
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  description: String,
  images: [String],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Product", productSchema);
