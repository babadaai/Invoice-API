const Customer = require("../models/customer.model");

exports.createCustomer = async (req, res, next) => {
  try {
    const { businessId, name, email, phones, address, notes } = req.body;
    const customer = await Customer.create({ businessId, name, email, phones, address, notes });
    res.status(201).json({ customer });
  } catch (err) {
    next(err);
  }
};

exports.getCustomersByBusiness = async (req, res, next) => {
  try {
    const { businessId } = req.params;
    const customers = await Customer.find({ businessId });
    res.status(200).json({ customers });
  } catch (err) {
    next(err);
  }
};

exports.updateCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await Customer.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json({ customer });
  } catch (err) {
    next(err);
  }
};

exports.deleteCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Customer.findByIdAndDelete(id);
    res.status(200).json({ message: "Customer deleted" });
  } catch (err) {
    next(err);
  }
};

exports.getAllCustomers = async (req, res, next) => {
    try {
      const customers = await Customer.find().populate("businessId", "name");
      res.status(200).json({ customers });
    } catch (err) {
      next(err);
    }
  };