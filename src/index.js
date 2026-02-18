const express = require('express');
const booksRouter = require('./routes/books');
const authorsRouter = require('./routes/authors');

const app = express();
app.use(express.json());

app.use('/books', booksRouter);
app.use('/authors', authorsRouter);

app.get('/', (req, res) => res.json({ message: 'Assignment API' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
