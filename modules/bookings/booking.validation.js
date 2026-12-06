const {
    MIN_TICKETS,
    MAX_TICKETS_PER_BOOKING
} = require("./booking.config");

const validateTicketCount = (ticketCount) => {
    if (
        !Number.isInteger(ticketCount) ||
        ticketCount < MIN_TICKETS ||
        ticketCount > MAX_TICKETS_PER_BOOKING
    ) {
        return {
            valid: false,
            message: `Ticket count must be between ${MIN_TICKETS} and ${MAX_TICKETS_PER_BOOKING}.`
        };
    }

    return {
        valid: true,
        message: "Ticket count is valid."
    };
};

module.exports = {
    validateTicketCount
};