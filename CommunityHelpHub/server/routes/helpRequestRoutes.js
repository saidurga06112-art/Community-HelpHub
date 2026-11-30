
const express = require("express");
const router = express.Router();

const {
  createHelpRequest,
  getMyRequests,
  getAllRequests,
  getVolunteers,
  acceptHelpRequest,
  completeHelpRequest,
  getDashboardStats
} = require("../controllers/helpRequestController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/stats", getDashboardStats);

router.post("/", createHelpRequest);
router.get("/my", getMyRequests);
router.get("/volunteers", getVolunteers);

router.patch("/:id/accept", acceptHelpRequest);
router.patch("/:id/complete", completeHelpRequest);

router.get("/", getAllRequests);

module.exports = router;
