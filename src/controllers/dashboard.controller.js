const mongoose = require("mongoose");
const Business = require("../models/business.model");
const Customer = require("../models/customer.model");
const Invoice = require("../models/invoice.model");

// Get stats for all businesses
exports.getStats = async (req, res, next) => {
  try {
    const businesses = await Business.find();

    const businessStats = await Promise.all(
      businesses.map(async (b) => {
        const businessId = b._id;

       
        const objectBusinessId = new mongoose.Types.ObjectId(businessId);

        const totalCustomers = await Customer.countDocuments({ businessId: objectBusinessId });
        const totalInvoices = await Invoice.countDocuments({ businessId: objectBusinessId });

        const totalRevenueAgg = await Invoice.aggregate([
          { $match: { businessId: objectBusinessId } },
          { $group: { _id: null, total: { $sum: "$total" } } }
        ]);
        const totalRevenue = totalRevenueAgg.length > 0 ? totalRevenueAgg[0].total : 0;

        return {
          businessId,
          businessName: b.name,
          totalCustomers,
          totalInvoices,
          totalRevenue
        };
      })
    );

    const totalCustomers = businessStats.reduce((sum, b) => sum + b.totalCustomers, 0);
    const totalInvoices = businessStats.reduce((sum, b) => sum + b.totalInvoices, 0);
    const totalRevenue = businessStats.reduce((sum, b) => sum + b.totalRevenue, 0);

    res.status(200).json({
      totalCustomers,
      totalInvoices,
      totalRevenue,
      businessStats
    });
  } catch (err) {
    next(err);
  }
};

// Get recent invoices (last 5) across all businesses
exports.getRecentInvoices = async (req, res, next) => {
  try {
    const invoices = await Invoice.find()
      .populate("customerId", "name")
      .populate("businessId", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json(invoices);
  } catch (err) {
    next(err);
  }
};
