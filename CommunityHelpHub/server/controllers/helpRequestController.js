
const HelpRequest = require("../models/HelpRequest");
const User = require("../models/User");

// Create a new help request
exports.createHelpRequest = async (req, res) => {
  try {
    const { title, category, description, location, urgency } = req.body;

    if (!title || !category || !description || !location) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const request = await HelpRequest.create({
      title,
      category,
      description,
      location,
      urgency,
      requestedBy: req.user._id
    });

    res.status(201).json({
      message: "Help request created successfully",
      request
    });
  } catch (error) {
    console.error("Create request error:", error);
    res.status(500).json({ message: "Server error creating request" });
  }
};

// Get requests created by the logged-in user
exports.getMyRequests = async (req, res) => {
  try {
    const requests = await HelpRequest.find({
      requestedBy: req.user._id
    })
      .populate("acceptedBy", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: requests.length,
      requests
    });
  } catch (error) {
    console.error("Get my requests error:", error);
    res.status(500).json({ message: "Server error fetching requests" });
  }
};

// Get pending requests for volunteers
exports.getAllRequests = async (req, res) => {
  try {
    const requests = await HelpRequest.find({
      status: "Pending",
      requestedBy: { $ne: req.user._id }
    })
      .populate("requestedBy", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: requests.length,
      requests
    });
  } catch (error) {
    console.error("Get all requests error:", error);
    res.status(500).json({ message: "Server error fetching requests" });
  }
};

// Get registered volunteers
// Get registered volunteers
exports.getVolunteers = async (req, res) => {
  try {
    const allUsers = await User.find({})
  .select("name email role isActive");

console.log("ALL REGISTERED USERS:", allUsers);
    const volunteers = await User.find({
      role: "volunteer",
      isActive: true
    }).select("name email phone role isActive");

    console.log("Logged-in user:", req.user);
    console.log("Volunteer count:", volunteers.length);
    console.log("Volunteer records:", volunteers);

    res.status(200).json({
      count: volunteers.length,
      volunteers
    });
  } catch (error) {
    console.error("Get volunteers error:", error);

    res.status(500).json({
      message: "Server error fetching volunteers"
    });
  }
};

// Volunteer accepts a pending request
exports.acceptHelpRequest = async (req, res) => {
  try {
    if (req.user.role !== "volunteer") {
      return res.status(403).json({
        message: "Only volunteers can accept help requests"
      });
    }

    const request = await HelpRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Help request not found"
      });
    }

    if (request.status !== "Pending") {
      return res.status(400).json({
        message: "This request is no longer available"
      });
    }

    if (request.requestedBy.toString() === req.user._id.toString()) {
      return res.status(403).json({
        message: "You cannot accept your own help request"
      });
    }

    request.status = "Accepted";
    request.acceptedBy = req.user._id;
    request.acceptedAt = new Date();

    await request.save();

    res.status(200).json({
      message: "Help request accepted successfully",
      request
    });
  } catch (error) {
    console.error("Accept request error:", error);
    res.status(500).json({ message: "Server error accepting request" });
  }
};

// Request owner, assigned volunteer, or admin marks it completed
exports.completeHelpRequest = async (req, res) => {
  try {
    const request = await HelpRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        message: "Help request not found"
      });
    }

    const isOwner =
      request.requestedBy.toString() === req.user._id.toString();

    const isAssignedVolunteer =
      request.acceptedBy &&
      request.acceptedBy.toString() === req.user._id.toString();

    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAssignedVolunteer && !isAdmin) {
      return res.status(403).json({
        message: "You are not authorized to complete this request"
      });
    }

    if (request.status !== "Accepted") {
      return res.status(400).json({
        message: "Only accepted requests can be completed"
      });
    }

    request.status = "Completed";
    request.completedAt = new Date();

    await request.save();

    res.status(200).json({
      message: "Help request marked as completed",
      request
    });
  } catch (error) {
    console.error("Complete request error:", error);
    res.status(500).json({ message: "Server error completing request" });
  }
};
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "user",
      isActive: true
    });

    const totalVolunteers = await User.countDocuments({
      role: "volunteer",
      isActive: true
    });

    const totalRequests = await HelpRequest.countDocuments();

    const completedRequests = await HelpRequest.countDocuments({
      status: "Completed"
    });

    res.status(200).json({
      totalUsers,
      totalVolunteers,
      totalRequests,
      completedRequests
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({
      message: "Unable to fetch dashboard statistics"
    });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "user",
      isActive: true
    });

    const totalVolunteers = await User.countDocuments({
      role: "volunteer",
      isActive: true
    });

    const totalRequests = await HelpRequest.countDocuments();

    const completedRequests = await HelpRequest.countDocuments({
      status: "Completed"
    });

    const pendingRequests = await HelpRequest.countDocuments({
      status: "Pending"
    });

    const acceptedRequests = await HelpRequest.countDocuments({
      status: "Accepted"
    });

    res.status(200).json({
      totalUsers,
      totalVolunteers,
      totalRequests,
      completedRequests,
      pendingRequests,
      acceptedRequests
    });

  } catch (error) {
    console.error("Dashboard stats error:", error);

    res.status(500).json({
      message: "Unable to fetch dashboard statistics"
    });
  }
};
