const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.locals.students = [
  { id: 1, name: 'John Doe', marks: 78 },
  { id: 2, name: 'Jane Smith', marks: 55 },
  { id: 3, name: 'Tom Fail', marks: 32 }
];

app.use(require('./middleware/logger'));

app.use('/', require('./routes/students'));

app.use((req, res) => res.status(404).send('Not found'));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).send(err.message || 'Internal Server Error');
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Task-3 server listening on http://localhost:${PORT}`));
