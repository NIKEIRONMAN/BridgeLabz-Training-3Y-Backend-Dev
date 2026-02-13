const express = require('express');
const router = express.Router();

router.get('/students', (req, res) => {
  const students = req.app.locals.students || [];
  res.render('students', { students });
});

router.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const students = req.app.locals.students || [];
  const student = students.find(s => s.id === id);
  if (!student) return res.status(404).send('Student not found');
  res.render('student', { student });
});

router.get('/add-student', (req, res) => res.render('add-student'));

router.post('/add-student', (req, res) => {
  const { name, marks } = req.body;
  if (!name || typeof marks === 'undefined') return res.status(400).send('Name and marks required');
  const students = req.app.locals.students;
  const nextId = students.length ? Math.max(...students.map(s => s.id)) + 1 : 1;
  students.push({ id: nextId, name, marks: Number(marks) });
  res.redirect('/students');
});

module.exports = router;
