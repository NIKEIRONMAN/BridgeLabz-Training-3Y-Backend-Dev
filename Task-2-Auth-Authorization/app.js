const express = require('express');
const app = express();

app.use(express.json());

app.locals.users = [
  { id: 1, name: 'Alice', email: 'alice@example.com', role: 'admin', password: 'adminpass' },
  { id: 2, name: 'Bob', email: 'bob@example.com', role: 'user', password: 'userpass' }
];

app.locals.tokens = {};

app.use(require('./middleware/logger'));

app.use('/', require('./routes/auth'));

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Task-2 server listening on http://localhost:${PORT}`));
