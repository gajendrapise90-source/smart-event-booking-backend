
const Joi = require("joi");

const eventBody = Joi.object({
    title: Joi.string().trim().max(150).required(),

    description: Joi.string().max(5000).allow("").default(""),

    location: Joi.string().trim().max(300).required(),

    startDate: Joi.date().iso().required(),

    endDate: Joi.date()
        .iso()
        .greater(Joi.ref("startDate"))
        .required(),

    capacity: Joi.number().integer().min(1).required(),

    ticketPrice: Joi.number().min(0).required()
});

const eventId = Joi.object({
    id: Joi.string().hex().length(24).required()
});

const listQuery = Joi.object({
    page: Joi.number().integer().min(1).default(1),

    limit: Joi.number().integer().min(1).max(100).default(10),

    status: Joi.string().valid("draft", "published").optional()
});
module.exports = {
    eventBody,
    eventId,
    listQuery,
    
};
