const express = require('express');
const router = express.Router();

router.get('/contact', (req, res) => {
  res.render('exercise3/contact');
});

router.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).render('exercise3/contact', { error: 'All fields required' });
  res.render('exercise3/contact-success', { name });
});

module.exports = router;
