const currentYear = new Date().getFullYear();

function validateYearMiddleware(req, res, next) {
  const year = req.body.year;
  if (year === undefined || year === null) return next();

  const parsed = Number(year);
  if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
    return res.status(400).json({ error: 'Year must be an integer.' });
  }

  if (parsed < 1000 || parsed > currentYear + 1) {
    return res.status(400).json({ error: `Year must be between 1000 and ${currentYear + 1}.` });
  }

  req.body.year = parsed;
  return next();
}

module.exports = { validateYearMiddleware };
