const Item = require("../models/itemModel");

// Simple dashboard statistics
exports.getDashboard = async (req, res) => {
  try {
    const totalItems = await Item.countDocuments({ user: req.user._id });
    const completedItems = await Item.countDocuments({ user: req.user._id, completed: true });

    res.json({
      totalItems,
      completedItems,
      pendingItems: totalItems - completedItems
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
