import { Product } from "../models/product.model.js";

export const getAllProducts = async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    category,
    minPrice = 4000,
    maxPrice,
    sortBy,
    sortOrder = "asc",
  } = req.query;

  const pageNum = Number(page);
  const limitNum = Number(limit);

  const filters = {};

  if (search) {
    filters.$or = [
      { name: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  if (category) {
    filters.category = category;
  }

  if (minPrice || maxPrice) {
    filters.price = {};
    if (minPrice) filters.price.$gte = Number(minPrice);
    if (maxPrice) filters.price.$lte = Number(maxPrice);
  }

  const sort = {
    [sortBy]: sortOrder === "asc" ? 1 : -1,
  };

  const totalItems = await Product.countDocuments(filters);

  const products = await Product.find(filters)
    .sort(sort)
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);

  res.send({
    totalItems,
    totalPages: Math.ceil(totalItems / limitNum),
    page: pageNum,
    data: products,
  });
};

export const createProduct = async (req, res) => {
  const { name, description, price, quantity, rating, manifactured_year } =
    req.body;

  const product = new product({
    name,
    description,
    price,
    quantity,
    rating,
    manifactured_year,
  });

  await Product.save();

  res.send({
    success: true,
    data: product,
  });
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, quantity, rating, manifactured_year } =
    req.body;

  const foundproduct = await Product.findById(id);

  if (!foundproduct) {
    return res.status(404).json({
      success: false,
      message: "product topilmadi",
    });
  }

  await Product.updateOne(
    { _id: id },
    { name },
    { description },
    { price },
    { quantity },
    { rating },
    { manifactured_year },
  );

  res.status(204).send();
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  const foundedproduct = await Product.findById(id);

  if (!foundedproduct) {
    return res.status(404).json({
      success: false,
      message: "product topilmadi",
    });
  }

  await Product.deleteOne({ _id: id });

  res.status(204).send();
};
