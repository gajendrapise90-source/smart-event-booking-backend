
const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  updateUserRole,
  updateUserStatus,
  deleteUser
} = require("./adminController");
const { protect, authorize } = require("../../middleware/auth");

// Only authenticated Admin users can access these routes
router.use(protect);
router.use(authorize("Admin"));

router.get("/users", getAllUsers);
router.patch("/users/:id/role", updateUserRole);
router.patch("/users/:id/status", updateUserStatus);
router.delete("/users/:id", deleteUser);

module.exports = router;
