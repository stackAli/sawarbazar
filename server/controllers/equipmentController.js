const Equipment = require("../models/Equipment");

// @desc    Create equipment listing
// @route   POST /api/equipment
// @access  Private
const createEquipment = async (req, res) => {
  try {
    const {
      name,
      category,
      condition,
      price,
      location,
      description,
      imageUrl,
    } = req.body;

    if (
      !name ||
      !category ||
      !condition ||
      price === undefined ||
      !location ||
      !description
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const equipment = await Equipment.create({
      name,
      category,
      condition,
      price,
      location,
      description,
      imageUrl,
      seller: req.user._id,
    });

    return res.status(201).json(equipment);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create equipment listing",
      error: error.message,
    });
  }
};

// @desc    Get all equipment listings with search and filters
// @route   GET /api/equipment
// @access  Public
const getEquipment = async (req, res) => {
  try {
    const { search, category, condition, location, minPrice, maxPrice } =
      req.query;

    const query = {};

    if (search && search.trim() !== "") {
      query.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { category: { $regex: search.trim(), $options: "i" } },
        { location: { $regex: search.trim(), $options: "i" } },
        { description: { $regex: search.trim(), $options: "i" } },
      ];
    }

    if (category && category.trim() !== "") {
      query.category = category.trim();
    }

    if (condition && condition.trim() !== "") {
      query.condition = condition.trim();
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

    const equipment = await Equipment.find(query)
      .populate("seller", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(equipment);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch equipment listings",
      error: error.message,
    });
  }
};

// @desc    Get single equipment listing
// @route   GET /api/equipment/:id
// @access  Public
const getEquipmentById = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id).populate(
      "seller",
      "name email"
    );

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment listing not found",
      });
    }

    return res.status(200).json(equipment);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch equipment listing",
      error: error.message,
    });
  }
};

// @desc    Update equipment listing
// @route   PUT /api/equipment/:id
// @access  Private
const updateEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment listing not found",
      });
    }

    if (
      equipment.seller.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to update this listing",
      });
    }

    const updatedEquipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json(updatedEquipment);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update equipment listing",
      error: error.message,
    });
  }
};

// @desc    Delete equipment listing
// @route   DELETE /api/equipment/:id
// @access  Private
const deleteEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment listing not found",
      });
    }

    if (
      equipment.seller.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You are not allowed to delete this listing",
      });
    }

    await equipment.deleteOne();

    return res.status(200).json({
      message: "Equipment listing deleted successfully",
      id: req.params.id,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete equipment listing",
      error: error.message,
    });
  }
};

module.exports = {
  createEquipment,
  getEquipment,
  getEquipmentById,
  updateEquipment,
  deleteEquipment,
};