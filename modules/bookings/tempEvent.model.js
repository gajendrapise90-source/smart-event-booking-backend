const mongoose = require("mongoose");

const tempEventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },

        ticketPrice: {
            type: Number,
            required: true,
            min: 0
        },

        totalCapacity: {
            type: Number,
            required: true,
            min: 1
        },

        availableSeats: {
            type: Number,
            required: true,
            min: 0
        },

        publishingStatus: {
            type: String,
            enum: ["draft", "published"],
            default: "draft"
        },

        eventDate: {
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("TempEvent", tempEventSchema);