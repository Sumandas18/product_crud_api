const productModel = require("../models/productModel");
const StatusCodes = require('../utils/statusCode')

class productController {
  async createProduct(req, res) {
    try {
      const {name, description, price, category, inStock } = req.body;
      const data = new productModel({ name, description, price, category, inStock });

      const productData = await data.save();

      return res.status(StatusCodes.CREATED).json({
        success: true,
        message: "Product created!",
        data: productData,
      });
    } catch (error) {
      return res.status(StatusCodes.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getAllProducts(req, res) {
    try {
      const products = await productModel.find();
      
      return res.status(StatusCodes.SUCCESS).json({
        success: true,
        message: "Product list",
        total: products.length,
        data: products,
      });
    } catch (error) {
      return res.status(StatusCodes.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getProductById(req, res) {
    try {
      const id = req.params.id;
      if (!id) {
        return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: "Invalid product ID format" });
      }
      const product = await productModel.findById(id);

      if (!product) {
        return res.status(StatusCodes.NOT_FOUND).json({
          success: false,
          message: "product is not found",
        });
      }
      return res.status(StatusCodes.SUCCESS).json({
        success: true,
        message: "Product Details",
        data: product,
      });
    } catch (error) {
      return res.status(StatusCodes.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateProduct(req, res) {
    try {
      const id = req.params.id;
      if (!id) {
        return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: "Invalid product ID format" });
      }
      const product = await productModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });

      if (!product) {
        return res.status(StatusCodes.NOT_FOUND).json({
          success: false,
          message: "product is not found",
        });
      }
      return res.status(StatusCodes.SUCCESS).json({
        success: true,
        message: "Product updated",
        data: product,
      });
    } catch (error) {
      return res.status(StatusCodes.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;
      if (!id) {
        return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: "Invalid product ID" });
      }
      const product = await productModel.findByIdAndDelete(id);

      if (!product) {
        return res.status(StatusCodes.NOT_FOUND).json({
          success: false,
          message: "product is not found",
        });
      }
      return res.status(StatusCodes.SUCCESS).json({
        success: true,
        message: "Product deleted!",
        data: product,
      });
    } catch (error) {
      return res.status(StatusCodes.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  
}

module.exports = new productController();