const Invoice = require("../models/invoice.model");
const Business = require("../models/business.model");

const Customer = require("../models/customer.model");

exports.createInvoice = async (req, res, next) => {
  try {
    const { businessId, customerId,address, items, tax = 0, invoiceDate, dueDate, notes, designTemplate } = req.body;


    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

   
    let subtotal = 0;
    let totalCbm = 0;
    const processedItems = items.map(item => {
      const total = item.quantity * item.unitPrice;
      subtotal += total;
      totalCbm += (item.cbm || 0) * item.quantity;
      return { ...item, total };
    });
    const taxAmount = (subtotal * tax) / 100;
    const total = subtotal + taxAmount;

   
    const invoiceNumber = `INV-${Date.now()}`;

    
    const invoice = await Invoice.create({
      businessId,
      customerId,
      invoiceNumber,
      address,
      items: processedItems,
      subtotal,
      tax,
      total,
      totalCbm,
      invoiceDate,
      dueDate,
      notes,
      designTemplate
    });

    res.status(201).json({ invoice });
  } catch (err) {
    next(err);
  }
};


// Get all invoices for a business
// exports.getInvoicesByBusiness = async (req, res, next) => {
//     try {
//       const { businessId } = req.params;
//       const today = new Date();
  

//       await Invoice.updateMany(
//         { 
//           businessId, 
//           dueDate: { $lt: today }, 
//           status: { $nin: ["paid", "overdue"] } 
//         },
//         { status: "overdue" }
//       );
  
//       const invoices = await Invoice.find({ businessId }).populate("customerId");
  
   
//       res.status(200).json({ invoices });
//     } catch (err) {
//       next(err);
//     }
//   };
  

exports.getInvoicesByBusiness = async (req, res, next) => {
    try {
      const { businessId } = req.params;
  
      const invoices = await Invoice.find({ businessId })
        .populate("customerId")
        .populate("businessId") 
        .sort({ createdAt: -1 });
  
      res.status(200).json({ invoices });
    } catch (err) {
      next(err);
    }
  };
  


// exports.getInvoice = async (req, res, next) => {
//     try {
//       const { id } = req.params;
//       const invoice = await Invoice.findById(id).populate("customerId").populate("businessId", "name");;
//       if (!invoice) return res.status(404).json({ message: "Invoice not found" });
  
//       const today = new Date();
  

//       if (invoice.dueDate && invoice.dueDate < today && invoice.status !== "paid" && invoice.status !== "overdue") {
//         invoice.status = "overdue";
//         await invoice.save(); 
//       }
  

//       res.status(200).json({ invoice });
//     } catch (err) {
//       next(err);
//     }
//   };

exports.getInvoice = async (req, res, next) => {
    try {
      const { id } = req.params;
      const invoice = await Invoice.findById(id)
        .populate("customerId")
        .populate("businessId"); 
  
      if (!invoice) {
        return res.status(404).json({ message: "Invoice not found" });
      }
  
      const today = new Date();
  
      if (
        invoice.dueDate &&
        invoice.dueDate < today &&
        invoice.status !== "paid" &&
        invoice.status !== "overdue"
      ) {
        invoice.status = "overdue";
        await invoice.save();
      }
  
      res.status(200).json({ invoice });
    } catch (err) {
      next(err);
    }
  };
  







  

// Update invoice status
exports.updateInvoiceStatus = async (req, res, next) => {
    try {
      const { id } = req.params; 
      const { status } = req.body; 
  
      const allowedStatuses = ["draft", "sent", "paid", "overdue"];
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid status value" });
      }
  
      const invoice = await Invoice.findById(id);
      if (!invoice) return res.status(404).json({ message: "Invoice not found" });
  
      invoice.status = status;
      await invoice.save();
  
      res.status(200).json({
        message: "Invoice status updated successfully",
        invoice
      });
    } catch (err) {
      next(err);
    }
  };
  

  exports.filterInvoices = async (req, res, next) => {
    try {
      const { businessId, status, customerName, fromDate, toDate } = req.query;
  
      const today = new Date();
  
      
      const overdueFilter = { 
        dueDate: { $lt: today }, 
        status: { $nin: ["paid", "overdue"] } 
      };
      if (businessId) overdueFilter.businessId = businessId;
  
      await Invoice.updateMany(overdueFilter, { status: "overdue" });
  
      
      let filter = {};
      if (businessId) filter.businessId = businessId;
      if (status) filter.status = status;
      if (customerName) filter.customerName = { $regex: customerName, $options: "i" };
      if (fromDate || toDate) filter.createdAt = {};
      if (fromDate) filter.createdAt.$gte = new Date(fromDate);
      if (toDate) filter.createdAt.$lte = new Date(toDate);
  
      
      const invoices = await Invoice.find(filter);
      res.status(200).json({ invoices });
    } catch (err) {
      next(err);
    }
  };
  