const Medicine = require("../models/Medicine");

// @desc    Create medicine listing
// @route   POST /api/medicines
// @access  Private
const createMedicine = async (req, res) => {
  try {
    const {
      name,
      category,
      usage,
      dosageInfo,
      price,
      vendorName,
      location,
      description,
      imageUrl,
    } = req.body;

    if (
      !name ||
      !category ||
      !usage ||
      !dosageInfo ||
      price === undefined ||
      !vendorName ||
      !location ||
      !description
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const medicine = await Medicine.create({
      name,
      category,
      usage,
      dosageInfo,
      price,
      vendorName,
      location,
      description,
      imageUrl,
      user: req.user._id,
    });

    return res.status(201).json(medicine);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create medicine listing",
      error: error.message,
    });
  }
};

// @desc    Get all medicine listings
// @route   GET /api/medicines
// @access  Public
const getMedicines = async (req, res) => {
  try {
    const { search, category, location, minPrice, maxPrice } = req.query;

    const query = {};

    if (search && search.trim() !== "") {
      query.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { category: { $regex: search.trim(), $options: "i" } },
        { usage: { $regex: search.trim(), $options: "i" } },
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

    const medicines = await Medicine.find(query)
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(medicines);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch medicine listings",
      error: error.message,
    });
  }
};

// @desc    Get single medicine listing
// @route   GET /api/medicines/:id
// @access  Public
const getMedicineById = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine listing not found",
      });
    }

    return res.status(200).json(medicine);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch medicine listing",
      error: error.message,
    });
  }
};

// @desc    Update medicine listing
// @route   PUT /api/medicines/:id
// @access  Private
const updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine listing not found",
      });
    }

    if (
      medicine.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to update this medicine listing",
      });
    }

    const updatedMedicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json(updatedMedicine);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update medicine listing",
      error: error.message,
    });
  }
};

// @desc    Delete medicine listing
// @route   DELETE /api/medicines/:id
// @access  Private
const deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);

    if (!medicine) {
      return res.status(404).json({
        message: "Medicine listing not found",
      });
    }

    if (
      medicine.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to delete this medicine listing",
      });
    }

    await medicine.deleteOne();

    return res.status(200).json({
      message: "Medicine listing deleted successfully",
      id: req.params.id,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete medicine listing",
      error: error.message,
    });
  }
};

module.exports = {
  createMedicine,
  getMedicines,
  getMedicineById,
  updateMedicine,
  deleteMedicine,
};