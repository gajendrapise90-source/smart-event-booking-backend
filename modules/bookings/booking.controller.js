const Booking = require("./booking.model");
const { validateTicketCount } = require("./booking.validation");
const Event = require("../events/event.model");
const mongoose = require("mongoose");
// Test controller
const testBooking = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Booking controller is working!"
    });
};

// Validate booking request
const validateBooking = (req, res) => {
    const { ticketCount } = req.body;

    const validation = validateTicketCount(ticketCount);

    if (!validation.valid) {
        return res.status(400).json({
            success: false,
            message: validation.message
        });
    }

    return res.status(200).json({
        success: true,
        message: validation.message
    });
};
// Create a new booking

const createBooking = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { eventId, ticketCount } = req.body;
        const userId = req.user._id;

        // Validate ticket quantity
        const validation = validateTicketCount(ticketCount);

        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                message: validation.message
            });
        }

        // Validate event ID
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event ID."
            });
        }

        let booking;
        let availableSeats;

        await session.withTransaction(async () => {

            // Atomically reserve available seats
            const reservedEvent = await Event.findOneAndUpdate(
                {
                    _id: eventId,
                    status: "published",
                    availableSeats: { $gte: ticketCount },
                    startDate: { $gt: new Date() }
                },
                {
                    $inc: { availableSeats: -ticketCount }
                },
                {
                    new: true,
                    session
                }
            );

            if (!reservedEvent) {
                const error = new Error(
                    "Event is unavailable or insufficient tickets."
                );
                error.statusCode = 400;
                throw error;
            }

            // Calculate total amount
            const totalAmount =
                reservedEvent.ticketPrice * ticketCount;

            // Create booking inside the same transaction
            const bookings = await Booking.create(
                [{
                    userId,
                    eventId: reservedEvent._id,
                    eventTitle: reservedEvent.title,
                    ticketPrice: reservedEvent.ticketPrice,
                    ticketCount,
                    totalAmount
                }],
                { session }
            );

            booking = bookings[0];
            availableSeats = reservedEvent.availableSeats;
        });

        return res.status(201).json({
            success: true,
            message: "Booking created successfully!",
            data: booking,
            availableSeats
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message
        });

    } finally {
        await session.endSession();
    }
};
// Cancel an existing booking

const cancelBooking = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { bookingId } = req.params;
        const userId = req.user._id;

        // Validate booking ID
        if (!mongoose.Types.ObjectId.isValid(bookingId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID."
            });
        }

        let cancelledBooking;
        let availableSeats;

        await session.withTransaction(async () => {

            // Find booking belonging to logged-in user
            const booking = await Booking.findOne({
                _id: bookingId,
                userId: userId,
                bookingStatus: "confirmed"
            }).session(session);

            if (!booking) {
                const existingBooking = await Booking.findOne({
                    _id: bookingId,
                    userId: userId
                }).session(session);

                const error = new Error(
                    existingBooking
                        ? "Booking is already cancelled."
                        : "Booking not found."
                );

                error.statusCode = existingBooking ? 400 : 404;
                throw error;
            }

            // Find event
            const event = await Event.findById(
                booking.eventId
            ).session(session);

            if (!event) {
                const error = new Error("Event not found.");
                error.statusCode = 404;
                throw error;
            }

            // Check 24-hour cancellation restriction
            const currentTime = new Date();
            const eventTime = new Date(event.startDate);

            const hoursRemaining =
                (eventTime - currentTime) / (1000 * 60 * 60);

            if (hoursRemaining <= 24) {
                const error = new Error(
                    "Booking cannot be cancelled within 24 hours of the event."
                );
                error.statusCode = 400;
                throw error;
            }

            // Restore available seats
           
const updatedEvent = await Event.findOneAndUpdate(
    {
        _id: event._id,
        $expr: {
            $lte: [
                { $add: ["$availableSeats", booking.ticketCount] },
                "$capacity"
            ]
        }
    },
    {
        $inc: {
            availableSeats: booking.ticketCount
        }
    },
    {
        new: true,
        session
    }
);

if (!updatedEvent) {
    const error = new Error(
        "Cannot restore tickets because event capacity would be exceeded."
    );
    error.statusCode = 409;
    throw error;
}


            // Update booking status
            booking.bookingStatus = "cancelled";
            booking.cancellationDate = new Date();

            await booking.save({ session });

            cancelledBooking = booking;
            availableSeats = updatedEvent.availableSeats;
        });

        return res.status(200).json({
            success: true,
            message: "Booking cancelled successfully!",
            data: cancelledBooking,
            availableSeats
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message
        });

    } finally {
        await session.endSession();
    }
};
// Get bookings of logged-in user
const getMyBookings = async (req, res) => {
    try {
        const userId = req.user._id;

        const bookings = await Booking.find({
            userId: userId
        }).sort({ bookingDate: -1 });

        return res.status(200).json({
            success: true,
            message: "Bookings retrieved successfully!",
            totalBookings: bookings.length,
            data: bookings
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Admin: Get all bookings
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("userId", "name email")
            .populate("eventId", "title location startDate")
            .sort({ bookingDate: -1 });

        return res.status(200).json({
            success: true,
            message: "All bookings retrieved successfully!",
            totalBookings: bookings.length,
            data: bookings
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    testBooking,
    validateBooking,
    createBooking,
    cancelBooking,
    getMyBookings,
    getAllBookings
};