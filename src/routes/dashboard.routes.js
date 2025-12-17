const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware"); 
const dashboardController = require("../controllers/dashboard.controller");


// Now stats & invoices are user-specific (all businesses of that user)
router.get("/stats", authMiddleware, dashboardController.getStats);
router.get("/recent-invoices", authMiddleware, dashboardController.getRecentInvoices);

module.exports = router;
