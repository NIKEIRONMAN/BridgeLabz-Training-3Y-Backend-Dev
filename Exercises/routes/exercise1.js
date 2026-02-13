const express = require('express');
const router = express.Router();

// GET /exercise1/users?name=Name - filter users by name
router.get('/users', (req, res) => {
  const { name } = req.query;
  const users = req.app.locals.users || [];
  if (name) {
    const filtered = users.filter(u => u.name.toLowerCase() === String(name).toLowerCase());
    return res.json(filtered);
  }
  res.json(users);
});

module.exports = router;
