
const router = require("express").Router();

const controller = require("./event.controller");
const validate = require("./event.middleware");

const {
    eventBody,
    eventId,
    listQuery
} = require("./event.validator");

const {
    protect,
    authorize,
    optionalProtect
} = require("../../middleware/auth");
const id = validate(eventId, "params");

// Public event listing
router.get(
    "/",
    validate(listQuery, "query"),
    controller.list
);

// Organizer: Get my own events
router.get(
    "/my-events",
    protect,
    authorize("Organizer", "Admin"),
    validate(listQuery, "query"),
    controller.listMyEvents
);

// Public event details
router.get(
    "/:id",
    optionalProtect,
    id,
    controller.get
);
// Organizer and Admin only
router.post(
    "/",
    protect,
    authorize("Organizer", "Admin"),
    validate(eventBody),
    controller.create
);

router.put(
    "/:id",
    protect,
    authorize("Organizer", "Admin"),
    id,
    validate(eventBody),
    controller.update
);

router.patch(
    "/:id/publish",
    protect,
    authorize("Organizer", "Admin"),
    id,
    controller.publish
);

router.patch(
    "/:id/unpublish",
    protect,
    authorize("Organizer", "Admin"),
    id,
    controller.unpublish
);

module.exports = router;
