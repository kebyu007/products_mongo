import Joi from "joi";
import { isObjectIdOrHexString } from "mongoose";

const isValidObjectId = (value, helpers) => {
  if (!isObjectIdOrHexString(value)) {
    return helpers.message({
      custom: "Field must be valid ObjectId.",
    });
  }
  return value;
};

export const CreateProductSchema = Joi.object({
  name: Joi.string().min(6).required(),
  description: Joi.string().min(10).required(),
  price: Joi.number().min(4000).max(2000000).required(),
  quantity: Joi.number().min(1).max(200).required(),
  rating: Joi.number().min(1).max(5),
  manifactured_year: Joi.date().required(),
  category: Joi.string().custom(isValidObjectId).required(),
});
