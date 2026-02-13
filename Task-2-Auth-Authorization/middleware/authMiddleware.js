module.exports = (req, res, next) => {
  const header = req.headers['authorization'] || req.headers['x-auth-token'];
  if (!header) return res.status(401).json({ error: 'Missing authorization token' });
  const token = header.startsWith('Bearer ') ? header.split(' ')[1] : header;
  const tokens = req.app.locals.tokens || {};
  if (!tokens[token]) return res.status(401).json({ error: 'Invalid token' });
  const users = req.app.locals.users || [];
  req.user = users.find(u => u.id === tokens[token]);
  next();
};
