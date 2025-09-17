import Joi from "joi";

export const carValidator = Joi.object({
    brand: Joi.string() .pattern(/^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$/) .required() .messages({
        'string.pattern.base':'Only chars allowed',
    }),

    price: Joi.number() .min(0) .max(1000000) .required() .messages({
        'number.min': 'Price must be a positive integer',
        'number.max': 'Price cannot be more than 1000000',
    }),

    year: Joi.number() .min(1990) .max(2025).required() .messages({
        'number.min': 'Year must be greater than 1989',
        'number.max': 'Year must be less than 2026',
    }),
})
