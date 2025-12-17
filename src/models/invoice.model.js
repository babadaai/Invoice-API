const mongoose = require("mongoose");

const lineItemSchema = new mongoose.Schema({
  description: { type: String, required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  total: { type: Number, required: true },
  cbm: { type: Number, default: 0 } 
});

const invoiceSchema = new mongoose.Schema(
  {
    businessId: { type: mongoose.Schema.Types.ObjectId, ref: "Business", required: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true }, 
    invoiceNumber: { type: String, required: true, unique: true },
    items: [lineItemSchema],
    subtotal: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    totalCbm: { type: Number, default: 0 }, 
    status: { type: String, enum: ["draft","sent","paid","overdue"], default: "draft" },
    invoiceDate:{type:Date},
    dueDate: { type: Date },
    notes: { type: String },
    designTemplate: { type: Object } 
  },
  { timestamps: true }
);

module.exports = mongoose.model("Invoice", invoiceSchema);
