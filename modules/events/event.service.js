
const Event = require("./event.model");

function notFound() {
    return Object.assign(new Error("Event not found"), {
        status: 404
    });
}

// Get only published events for public listing
async function list({ page, limit }) {
    const filter = { status: "published" };

    const [data, total] = await Promise.all([
        Event.find(filter)
            .sort({ createdAt: -1, _id: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .lean(),

        Event.countDocuments(filter)
    ]);

    return {
        data,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    };
}

// Get events created by a specific organizer
async function listByOrganizer(organizerId, { page, limit, status }) {
    const filter = { organizer: organizerId };

    if (status) {
        filter.status = status;
    }

    const [data, total] = await Promise.all([
        Event.find(filter)
            .sort({ createdAt: -1, _id: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .lean(),

        Event.countDocuments(filter)
    ]);

    return {
        data,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    };
}

// Get single event
async function get(id, user = null) {
    const event = await Event.findById(id);

    if (!event) {
        throw notFound();
    }

    if (event.status !== "published") {
        const isAdmin = user?.role === "Admin";

        const isOwner =
            user?.role === "Organizer" &&
            event.organizer?.toString() === user._id.toString();

        if (!isAdmin && !isOwner) {
            throw notFound();
        }
    }

    return event;
}

// Create event
async function create(body, user) {
    const eventData = {
        ...body,
        organizer: user._id,
        availableSeats: body.capacity
    };

    return Event.create(eventData);
}

// Update event
async function update(id, body, user) {
    const event = await Event.findById(id);

    if (!event) {
        throw notFound();
    }

    if (
        user.role !== "Admin" &&
        event.organizer?.toString() !== user._id.toString()
    ) {
        throw Object.assign(
            new Error("You are not authorized to update this event"),
            { status: 403 }
        );
    }

    const bookedSeats = event.capacity - event.availableSeats;

    if (body.capacity < bookedSeats) {
        throw Object.assign(
            new Error("Capacity cannot be less than already booked seats"),
            { status: 400 }
        );
    }

    event.title = body.title;
    event.description = body.description;
    event.location = body.location;
    event.startDate = body.startDate;
    event.endDate = body.endDate;
    event.capacity = body.capacity;
    event.ticketPrice = body.ticketPrice;
    event.availableSeats = body.capacity - bookedSeats;

    await event.save();

    return event;
}

// Publish / Unpublish event
async function changeStatus(id, status, user) {
    const event = await Event.findById(id);

    if (!event) {
        throw notFound();
    }

    if (
        user.role !== "Admin" &&
        event.organizer?.toString() !== user._id.toString()
    ) {
        throw Object.assign(
            new Error("You are not authorized to change this event status"),
            { status: 403 }
        );
    }

    event.status = status;
    event.publishedAt = status === "published" ? new Date() : null;

    await event.save();

    return event;
}

module.exports = {
    list,
    listByOrganizer,
    get,
    create,
    update,
    changeStatus
};
