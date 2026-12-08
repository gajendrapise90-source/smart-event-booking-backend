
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

exports.get = async (req, res, next) => {
    try {
        const data = await service.get(req.validated.params.id);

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
        const data = await service.create(req.validated.body);

        res.location(`/api/events/${data.id}`)
            .status(201)
            .json({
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
            req.validated.body
        );

        res.json({
            success: true,
            message: "Event updated",
            data
        });
    } catch (error) {
        next(error);
    }
};

exports.publish = async (req, res, next) => {
    try {
        const data = await service.changeStatus(
            req.validated.params.id,
            "published"
        );

        res.json({
            success: true,
            message: "Event published",
            data
        });
    } catch (error) {
        next(error);
    }
};

exports.unpublish = async (req, res, next) => {
    try {
        const data = await service.changeStatus(
            req.validated.params.id,
            "draft"
        );

        res.json({
            success: true,
            message: "Event unpublished",
            data
        });
    } catch (error) {
        next(error);
    }
};
