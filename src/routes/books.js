const express = require('express');
const { validateYearMiddleware } = require('../middleware/validate');
const router = express.Router();

let nextId = 3;
const books = [
  { id: 1, title: 'The Odyssey', author: 'Homer', year: 800 },
  { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813 }
];

// GET /books?author=&year=&page=&limit=
router.get('/', (req, res) => {
  let results = books.slice();

  if (req.query.author) {
    const q = req.query.author.toLowerCase();
    results = results.filter(b => (b.author || '').toLowerCase().includes(q));
  }

  if (req.query.year) {
    const y = Number(req.query.year);
    if (!Number.isFinite(y)) return res.status(400).json({ error: 'Invalid year query parameter' });
    results = results.filter(b => b.year === y);
  }

  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.max(1, Number(req.query.limit) || 10);
  const start = (page - 1) * limit;
  const paged = results.slice(start, start + limit);

  res.json({ total: results.length, page, limit, data: paged });
});

// GET /books/search?title=...
router.get('/search', (req, res) => {
  const q = (req.query.title || '').toLowerCase();
  if (!q) return res.status(400).json({ error: 'Please provide a title query parameter' });
  const found = books.filter(b => (b.title || '').toLowerCase().includes(q));
  res.json({ total: found.length, data: found });
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: 'Not found' });
  res.json(book);
});

router.post('/', validateYearMiddleware, (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author) return res.status(400).json({ error: 'Missing title or author' });
  const book = { id: nextId++, title, author, year };
  books.push(book);
  res.status(201).json(book);
});

router.put('/:id', validateYearMiddleware, (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: 'Not found' });
  const { title, author, year } = req.body;
  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  if (year !== undefined) book.year = year;
  res.json(book);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const [removed] = books.splice(idx, 1);
  res.json(removed);
});

module.exports = router;
