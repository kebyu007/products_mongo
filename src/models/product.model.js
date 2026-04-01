import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: mongoose.SchemaTypes.String,
      minLength: 6,
    },
    description: {
      type: mongoose.SchemaTypes.String,
      minLength: 10,
    },
    price: {
      type: mongoose.SchemaTypes.Number,
      min: 4000,
      max: 2000000,
    },
    quantity: {
      type: mongoose.SchemaTypes.Number,
      min: 1,
      max: 200,
    },
    rating: {
      type: mongoose.SchemaTypes.Number,
      min: 1,
      max: 5,
      default: 1,
    },
    manfactured_year: {
      type: mongoose.SchemaTypes.Date,
    },
    category: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: "Category",
    },
  },
  {
    versionKey: false,
    collection: "products",
    timestamps: true,
  },
);

export const Product = mongoose.model("Product", ProductSchema);
