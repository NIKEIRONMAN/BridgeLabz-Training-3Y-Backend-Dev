const express = require('express');
const router = express.Router();

router.get('/gallery', (req, res) => {
  const images = req.app.locals.images || [];
  res.render('exercise5/gallery', { images });
});

module.exports = router;
