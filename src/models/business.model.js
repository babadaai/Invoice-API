const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    emails: [{ type: String }],          
    phones: [{ type: String }],         
    address: { type: String },
    invoicePrefix: { type: String },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Business", businessSchema);
