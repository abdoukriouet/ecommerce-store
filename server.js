const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// قاعدة بيانات المنتجات - Products Database
const products = [
  { id: 1, name: 'اللابتوب الاحترافي', price: 899, category: 'electronics', image: '💻' },
  { id: 2, name: 'الهاتف الذكي', price: 699, category: 'electronics', image: '📱' },
  { id: 3, name: 'سماعات بلوتوث', price: 149, category: 'audio', image: '🎧' },
  { id: 4, name: 'شاشة 4K', price: 299, category: 'electronics', image: '🖥️' },
  { id: 5, name: 'لوحة المفاتيح الميكانيكية', price: 129, category: 'accessories', image: '⌨️' },
  { id: 6, name: 'الماوس اللاسلكي', price: 49, category: 'accessories', image: '🖱️' },
];

let cart = [];

// الحصول على جميع المنتجات
app.get('/api/products', (req, res) => {
  res.json(products);
});

// الحصول على منتج واحد
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'المنتج غير موجود' });
  }
});

// الحصول على السلة
app.get('/api/cart', (req, res) => {
  res.json(cart);
});

// إضافة للسلة
app.post('/api/cart', (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find(p => p.id == productId);
  
  if (!product) return res.status(404).json({ error: 'المنتج غير موجود' });
  
  const existingItem = cart.find(item => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ productId, quantity, product });
  }
  
  res.json({ message: 'تمت الإضافة للسلة', cart });
});

// حذف من السلة
app.delete('/api/cart/:productId', (req, res) => {
  cart = cart.filter(item => item.productId != req.params.productId);
  res.json({ message: 'تم الحذف من السلة', cart });
});

// حساب الإجمالي
app.get('/api/cart/total', (req, res) => {
  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  res.json({ total, itemsCount: cart.length });
});

app.listen(PORT, () => {
  console.log(`🛒 E-commerce Store running on http://localhost:${PORT}`);
});
