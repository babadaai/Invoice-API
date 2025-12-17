const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customer.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// All routes protected
router.use(authMiddleware);

router.post("/add-customer", customerController.createCustomer);
router.get("/get-customer/:businessId", customerController.getCustomersByBusiness);
router.put("/update-customer/:id", customerController.updateCustomer);
router.delete("/delete-customer/:id", customerController.deleteCustomer);
router.get("/get-customers", customerController.getAllCustomers);

module.exports = router;
