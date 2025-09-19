const mongoose = require('mongoose');
const Product  = require('../model/product');

async function saveProduct({ name, quantity, price }) {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect('mongodb://localhost:27017/grocery_db');
  }
  return Product.create({ name, quantity, price });
}

module.exports = saveProduct;