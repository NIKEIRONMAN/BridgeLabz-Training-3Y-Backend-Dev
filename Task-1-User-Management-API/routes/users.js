const express = require('express');
const router = express.Router();
const validateUser = require('../middleware/validateUser');

router.get('/', (req, res) => {
  const users = req.app.locals.users || [];
  res.json(users);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const users = req.app.locals.users || [];
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

router.post('/', validateUser, (req, res) => {
  const users = req.app.locals.users;
  const nextId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const { name, email, role } = req.body;
  const user = { id: nextId, name, email, role };
  users.push(user);
  res.status(201).json(user);
});

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const users = req.app.locals.users || [];
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { name, email, role } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (role) user.role = role;
  res.json(user);
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const users = req.app.locals.users || [];
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return res.status(404).json({ error: 'User not found' });
  const removed = users.splice(idx, 1)[0];
  res.json(removed);
});

module.exports = router;
