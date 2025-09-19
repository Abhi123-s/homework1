const router      = require('express').Router();
const saveProduct = require('../data/commodity');
const Product     = require('../model/product');

/* 1. show empty form */
router.get('/', (req,res)=> res.render('add-product'));

/* 2. save product (uses commodity file) */
router.post('/products', async (req,res)=>{
  await saveProduct(req.body);
  res.redirect('/top5');
});

/* 3. top-5 page */
router.get('/top5', async (req,res)=>{
  const products = await Product.find()
                                .select('name price')
                                .sort({ price:1 })
                                .limit(5)
                                .lean();
  res.render('top5', { products });
});

module.exports = router;