

const mongoose = require("mongoose");

const phoneSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  imei: { type: String, required: true },
  imeisv: { type: String },
  brand: { type: String },
  model: { type: String }
});

module.exports = mongoose.model("Phone", phoneSchema);
