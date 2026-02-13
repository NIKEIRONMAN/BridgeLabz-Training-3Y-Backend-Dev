// Exercises project - single Express app hosting 6 exercises
const express = require('express');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// public static files
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data stores used by exercises
app.locals.users = [
  { id: 1, name: 'John', email: 'john@example.com', role: 'admin' },
  { id: 2, name: 'Jane', email: 'jane@example.com', role: 'user' },
  { id: 3, name: 'John', email: 'john2@example.com', role: 'guest' }
];

app.locals.images = [
  'photo1.jpg',
  'photo2.jpg',
  'photo3.jpg'
];

app.locals.posts = [
  { id: 1, title: 'First Post', content: 'Hello world' }
];

// Middleware
app.use(require('./middleware/responseTime'));
app.use(require('./middleware/logger'));

// Routes for exercises
app.use('/exercise1', require('./routes/exercise1'));
app.use('/exercise3', require('./routes/exercise3'));
app.use('/exercise5', require('./routes/exercise5'));
app.use('/exercise6', require('./routes/exercise6'));

// 404 page (Exercise 4)
app.use((req, res, next) => {
  res.status(404).render('404');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Exercises app listening on http://localhost:${PORT}`));
