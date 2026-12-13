
const service = require("./event.service");

exports.list = async (req, res, next) => {
    try {
        const result = await service.list(req.validated.query);

        res.json({
            success: true,
            ...result
        });
    } catch (error) {
        next(error);
    }
};

// Get events created by the logged-in organizer
exports.listMyEvents = async (req, res, next) => {
    try {
        const result = await service.listByOrganizer(
            req.user._id,
            req.validated.query
        );

        res.json({
            success: true,
            ...result
        });
    } catch (error) {
        next(error);
    }
};

exports.get = async (req, res, next) => {
    try {
const data = await service.get(
    req.validated.params.id,
    req.user || null
);
        res.json({
            success: true,
            data
        });
    } catch (error) {
        next(error);
    }
};

exports.create = async (req, res, next) => {
  try {
const data = await service.create(
  req.validated.body,
  req.user
);
    res.location(`/api/events/${data.id}`).status(201).json({
      success: true,
      message: "Event created",
      data
    });
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const data = await service.update(
      req.validated.params.id,
      req.validated.body,
      req.user
    );

    res.json({ success: true, message: "Event updated", data });
  } catch (error) {
    next(error);
  }
};

exports.publish = async (req, res, next) => {
  try {
    const data = await service.changeStatus(
      req.validated.params.id,
      "published",
      req.user
    );

    res.json({ success: true, message: "Event published", data });
  } catch (error) {
    next(error);
  }
};

exports.unpublish = async (req, res, next) => {
  try {
    const data = await service.changeStatus(
      req.validated.params.id,
      "draft",
      req.user
    );

    res.json({ success: true, message: "Event unpublished", data });
  } catch (error) {
    next(error);
  }
};