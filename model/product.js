const { Schema, model } = require('mongoose');

const productSchema = new Schema({
  name    : { type:String, required:true },
  quantity: { type:Number, required:true, min:0 },
  price   : { type:Number, required:true, min:0 }
});

module.exports = model('Product', productSchema);