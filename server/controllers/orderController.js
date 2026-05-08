const Order = require("../models/Order");
const Notification = require("../models/Notification");

// @desc    Create order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const {
      items,
      customerName,
      phone,
      address,
      city,
      paymentMethod,
      totalAmount,
    } = req.body;

    if (
      !items ||
      items.length === 0 ||
      !customerName ||
      !phone ||
      !address ||
      !city ||
      totalAmount === undefined
    ) {
      return res.status(400).json({
        message: "Please fill all required checkout fields",
      });
    }

    const order = await Order.create({
      user: req.user._id,
      items,
      customerName,
      phone,
      address,
      city,
      paymentMethod,
      totalAmount,
    });

    await Notification.create({
      user: req.user._id,
      title: "Order placed successfully",
      message: `Your order of Rs. ${Number(totalAmount).toLocaleString()} has been placed.`,
      type: "system",
    });

    return res.status(201).json(order);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to place order",
      error: error.message,
    });
  }
};

// @desc    Get logged-in user's orders
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

// @desc    Get all orders for admin
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch all orders",
      error: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
};