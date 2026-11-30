
const User = require("../models/User");
const HelpRequest = require("../models/HelpRequest");

// GET ADMIN DASHBOARD DATA
exports.getAdminDashboard = async (req, res) => {
  try {
    const [
      totalUsers,
      totalVolunteers,
      activeUsers,
      totalRequests,
      pendingRequests,
      acceptedRequests,
      completedRequests
    ] = await Promise.all([
      User.countDocuments({ role: "user" }),
      User.countDocuments({ role: "volunteer" }),
      User.countDocuments({ isActive: true }),
      HelpRequest.countDocuments(),
      HelpRequest.countDocuments({ status: "Pending" }),
      HelpRequest.countDocuments({ status: "Accepted" }),
      HelpRequest.countDocuments({ status: "Completed" })
    ]);

    res.status(200).json({
      stats: {
        totalUsers,
        totalVolunteers,
        activeUsers,
        totalRequests,
        pendingRequests,
        acceptedRequests,
        completedRequests
      }
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);
    res.status(500).json({ message: "Unable to load admin dashboard" });
  }
};

// GET ALL USERS
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({ users });
  } catch (error) {
    console.error("Get users error:", error);
    res.status(500).json({ message: "Unable to load users" });
  }
};

// CHANGE USER ROLE
exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!["user", "volunteer"].includes(role)) {
      return res.status(400).json({
        message: "Role must be user or volunteer"
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(403).json({
        message: "Admin roles cannot be changed here"
      });
    }

    user.role = role;
    await user.save();

    res.status(200).json({
      message: "User role updated successfully",
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Update role error:", error);
    res.status(500).json({ message: "Unable to update user role" });
  }
};

// ACTIVATE OR DEACTIVATE USER
exports.updateUserStatus = async (req, res) => {
  try {
    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        message: "isActive must be true or false"
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin" || user._id.equals(req.user._id)) {
      return res.status(403).json({
        message: "You cannot change this account's status"
      });
    }

    user.isActive = isActive;
    await user.save();

    res.status(200).json({
      message: `User ${isActive ? "activated" : "deactivated"} successfully`
    });
  } catch (error) {
    console.error("Update user status error:", error);
    res.status(500).json({ message: "Unable to update user status" });
  }
};

// GET ALL HELP REQUESTS
exports.getAllAdminRequests = async (req, res) => {
  try {
    const requests = await HelpRequest.find()
      .populate("requestedBy", "name email phone")
      .populate("acceptedBy", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({ requests });
  } catch (error) {
    console.error("Admin requests error:", error);
    res.status(500).json({ message: "Unable to load help requests" });
  }
};

// UPDATE REQUEST STATUS
exports.updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Completed"].includes(status)) {
      return res.status(400).json({
        message: "Admin can set a request to Pending or Completed"
      });
    }

    const request = await HelpRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = status;

    if (status === "Pending") {
      request.acceptedBy = null;
      request.acceptedAt = null;
      request.completedAt = null;
    } else {
      request.completedAt = new Date();
    }

    await request.save();

    res.status(200).json({
      message: `Request updated to ${status}`,
      request
    });
  } catch (error) {
    console.error("Update request status error:", error);
    res.status(500).json({ message: "Unable to update request" });
  }
};
