const express = require("express");
const router = express.Router();
const invoiceController = require("../controllers/invoice.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.use(authMiddleware);

router.get("/search", invoiceController.filterInvoices);

// Add invoice
router.post("/add-invoice", invoiceController.createInvoice);

// Get all invoices for a business (optional, can stay)
router.get("/get-invoices/:businessId", invoiceController.getInvoicesByBusiness);

// Get single invoice by ID — generic route goes last
router.get("/:id", invoiceController.getInvoice);

// Update invoice status
router.put("/update-status/:id", invoiceController.updateInvoiceStatus);

module.exports = router;
