const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const errorHandler = require("./src/middlewares/error.middleware");

const authRoutes = require("./src/routes/auth.routes");
const businessRoutes = require("./src/routes/business.routes");
const invoiceRoutes = require("./src/routes/invoice.routes");
const customerRoutes = require("./src/routes/customer.routes");
const dashboardRoutes = require("./src/routes/dashboard.routes");

const app = express();

// middlewares

app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  }));
app.use(express.json());
app.use(cookieParser());




app.use("/api/auth", authRoutes);
app.use("/api/business", businessRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/customers",customerRoutes)
app.use("/api/dashboard", dashboardRoutes);

// error handler
app.use(errorHandler);

module.exports = app;
