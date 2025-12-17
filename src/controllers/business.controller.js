const Business = require("../models/business.model");

// Create a new business
exports.createBusiness = async (req, res, next) => {
  try {
    const { name, emails, phones, address, invoicePrefix } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Business name is required" });
    }


    const emailsArray = Array.isArray(emails) ? emails : emails ? [emails] : [];
    const phonesArray = Array.isArray(phones) ? phones : phones ? [phones] : [];

    const business = await Business.create({
      name,
      emails: emailsArray,
      phones: phonesArray,
      address,
      invoicePrefix,
      createdBy: req.user?._id || null, 
    });

    res.status(201).json({
      message: "Business created successfully",
      business,
    });
  } catch (err) {
    next(err);
  }
};


exports.getBusinesses = async (req, res, next) => {
  try {
    const businesses = await Business.find();
    res.status(200).json({ businesses });
  } catch (err) {
    next(err);
  }
};
