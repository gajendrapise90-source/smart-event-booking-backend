const TempEvent = require("./tempEvent.model");

// Create a sample event
const createTempEvent = async (req, res) => {
    try {
        const {
            title,
            ticketPrice,
            totalCapacity,
            eventDate
        } = req.body;

        if (
            !title ||
            ticketPrice === undefined ||
            totalCapacity === undefined ||
            !eventDate
        ) {
            return res.status(400).json({
                success: false,
                message: "All event fields are required."
            });
        }

        if (
            typeof ticketPrice !== "number" ||
            ticketPrice < 0 ||
            !Number.isInteger(totalCapacity) ||
            totalCapacity < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid ticket price and total capacity."
            });
        }

        const event = await TempEvent.create({
            title,
            ticketPrice,
            totalCapacity,
            availableSeats: totalCapacity,
            publishingStatus: "published",
            eventDate
        });

        return res.status(201).json({
            success: true,
            message: "Temporary event created successfully!",
            data: event
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createTempEvent
};