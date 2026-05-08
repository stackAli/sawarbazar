const Supply = require("../models/Supply");

// @desc    Create supply listing
// @route   POST /api/supplies
// @access  Private
const createSupply = async (req, res) => {
  try {
    const {
      productName,
      category,
      vendorName,
      quantity,
      price,
      location,
      description,
      imageUrl,
    } = req.body;

    if (
      !productName ||
      !category ||
      !vendorName ||
      !quantity ||
      price === undefined ||
      !location ||
      !description
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const supply = await Supply.create({
      productName,
      category,
      vendorName,
      quantity,
      price,
      location,
      description,
      imageUrl,
      user: req.user._id,
    });

    return res.status(201).json(supply);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create supply listing",
      error: error.message,
    });
  }
};

// @desc    Get all supplies
// @route   GET /api/supplies
// @access  Public
const getSupplies = async (req, res) => {
  try {
    const { search, category, location, minPrice, maxPrice } = req.query;

    const query = {};

    if (search && search.trim() !== "") {
      query.$or = [
        { productName: { $regex: search.trim(), $options: "i" } },
        { category: { $regex: search.trim(), $options: "i" } },
        { vendorName: { $regex: search.trim(), $options: "i" } },
        { location: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } },
      ];
    }

    if (category && category.trim() !== "") {
      query.category = category.trim();
    }

    if (location && location.trim() !== "") {
      query.location = { $regex: location.trim(), $options: "i" };
    }

    if (minPrice || maxPrice) {
      query.price = {};

      if (minPrice) {
        query.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        query.price.$lte = Number(maxPrice);
      }
    }

    const supplies = await Supply.find(query)
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(supplies);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch supplies",
      error: error.message,
    });
  }
};

// @desc    Get single supply
// @route   GET /api/supplies/:id
// @access  Public
const getSupplyById = async (req, res) => {
  try {
    const supply = await Supply.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!supply) {
      return res.status(404).json({
        message: "Supply listing not found",
      });
    }

    return res.status(200).json(supply);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch supply listing",
      error: error.message,
    });
  }
};

// @desc    Update supply
// @route   PUT /api/supplies/:id
// @access  Private
const updateSupply = async (req, res) => {
  try {
    const supply = await Supply.findById(req.params.id);

    if (!supply) {
      return res.status(404).json({
        message: "Supply listing not found",
      });
    }

    if (
      supply.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to update this supply listing",
      });
    }

    const updatedSupply = await Supply.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json(updatedSupply);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update supply listing",
      error: error.message,
    });
  }
};

// @desc    Delete supply
// @route   DELETE /api/supplies/:id
// @access  Private
const deleteSupply = async (req, res) => {
  try {
    const supply = await Supply.findById(req.params.id);

    if (!supply) {
      return res.status(404).json({
        message: "Supply listing not found",
      });
    }

    if (
      supply.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to delete this supply listing",
      });
    }

    await supply.deleteOne();

    return res.status(200).json({
      message: "Supply listing deleted successfully",
      id: req.params.id,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete supply listing",
      error: error.message,
    });
  }
};

module.exports = {
  createSupply,
  getSupplies,
  getSupplyById,
  updateSupply,
  deleteSupply,
};