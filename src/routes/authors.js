const express = require('express');
const router = express.Router();

let nextAuthorId = 3;
const authors = [
  { id: 1, name: 'Homer', bio: 'Ancient Greek epic poet' },
  { id: 2, name: 'Jane Austen', bio: 'English novelist' }
];

router.get('/', (req, res) => res.json({ total: authors.length, data: authors }));

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const a = authors.find(x => x.id === id);
  if (!a) return res.status(404).json({ error: 'Not found' });
  res.json(a);
});

router.post('/', (req, res) => {
  const { name, bio } = req.body;
  if (!name) return res.status(400).json({ error: 'Missing name' });
  const a = { id: nextAuthorId++, name, bio };
  authors.push(a);
  res.status(201).json(a);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const a = authors.find(x => x.id === id);
  if (!a) return res.status(404).json({ error: 'Not found' });
  const { name, bio } = req.body;
  if (name !== undefined) a.name = name;
  if (bio !== undefined) a.bio = bio;
  res.json(a);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = authors.findIndex(x => x.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const [removed] = authors.splice(idx, 1);
  res.json(removed);
});

module.exports = router;
