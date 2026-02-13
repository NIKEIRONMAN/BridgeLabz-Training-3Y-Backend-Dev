const express = require('express');
const router = express.Router();

router.get('/blog', (req, res) => {
  const posts = req.app.locals.posts || [];
  res.render('exercise6/list', { posts });
});

router.get('/blog/new', (req, res) => {
  res.render('exercise6/new');
});

router.post('/blog', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) return res.status(400).render('exercise6/new', { error: 'Title and content required' });
  const posts = req.app.locals.posts;
  const nextId = posts.length ? Math.max(...posts.map(p => p.id)) + 1 : 1;
  posts.push({ id: nextId, title, content });
  res.redirect('/exercise6/blog');
});

router.get('/blog/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const posts = req.app.locals.posts || [];
  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).send('Post not found');
  res.render('exercise6/show', { post });
});

module.exports = router;
