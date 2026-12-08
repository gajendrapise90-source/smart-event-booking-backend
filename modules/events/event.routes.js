
const router = require("express").Router();

const controller = require("./event.controller");
const validate = require("./event.middleware");

const {
    eventBody,
    eventId,
    listQuery
} = require("./event.validator");

const id = validate(eventId, "params");

// List events
router.get(
    "/",
    validate(listQuery, "query"),
    controller.list
);

// Get event by ID
router.get(
    "/:id",
    id,
    controller.get
);

// Create event
router.post(
    "/",
    validate(eventBody),
    controller.create
);

// Update event
router.put(
    "/:id",
    id,
    validate(eventBody),
    controller.update
);

// Publish event
router.patch(
    "/:id/publish",
    id,
    controller.publish
);

// Unpublish event
router.patch(
    "/:id/unpublish",
    id,
    controller.unpublish
);

module.exports = router;
