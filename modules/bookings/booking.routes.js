
const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../../middleware/auth");

const {
    testBooking,
    validateBooking,
    createBooking,
    cancelBooking,
    getMyBookings,
    getAllBookings
} = require("./booking.controller");

router.get("/test", testBooking);
router.post("/validate", validateBooking);

router.post("/create", protect, createBooking);
router.patch("/:bookingId/cancel", protect, cancelBooking);
router.get("/admin/all", protect, authorize("Admin"), getAllBookings);
router.get("/my-bookings", protect, getMyBookings);

module.exports = router;
