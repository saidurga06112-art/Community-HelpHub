
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getAdminDashboard,
  getAllUsers,
  updateUserRole,
  updateUserStatus,
  getAllAdminRequests,
  updateRequestStatus
} = require("../controllers/adminController");

// Every admin route requires login.
router.use(protect);

// Admin-only authorization.
const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied. Admin only."
    });
  }

  next();
};

router.use(adminOnly);

router.get("/stats", getAdminDashboard);

router.get("/users", getAllUsers);
router.patch("/users/:id/role", updateUserRole);
router.patch("/users/:id/status", updateUserStatus);

router.get("/requests", getAllAdminRequests);
router.patch("/requests/:id/status", updateRequestStatus);

module.exports = router;
