const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User"
        },

        eventId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "Event"
        },

        eventTitle: {
            type: String,
            required: true
        },

        ticketPrice: {
            type: Number,
            required: true,
            min: 0
        },
        
        ticketCount: {
            type: Number,
            required: true,
            min: 1
        },

        totalAmount: {
            type: Number,
            required: true,
            min: 0
        },

        bookingStatus: {
            type: String,
            enum: ["confirmed", "cancelled"],
            default: "confirmed"
        },

        bookingDate: {
            type: Date,
            default: Date.now
        },

        cancellationDate: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Booking", bookingSchema);