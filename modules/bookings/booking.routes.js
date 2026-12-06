
const express = require("express");
const router = express.Router();
const tempAuth = require("../../middleware/tempAuth.middleware");
const { createTempEvent } = require("./tempEvent.controller");
const {
    testBooking,
    validateBooking,
    createBooking,
    cancelBooking,
    getMyBookings
} = require("./booking.controller");
router.get("/test", testBooking);

// Validate ticket quantity
router.post("/validate", validateBooking);
router.get("/test-auth", tempAuth, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Temporary authentication successful!",
        userId: req.user.id
    });
});
// Create temporary event for booking tests
router.post("/temp-events", createTempEvent);
// Create a booking (temporary authentication)
router.post("/create", tempAuth, createBooking);
router.patch("/:bookingId/cancel", tempAuth, cancelBooking);
router.get("/my-bookings", tempAuth, getMyBookings);
module.exports = router;