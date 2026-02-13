module.exports = (req, res, next) => {
  console.log(`[Task-3] ${req.method} ${req.originalUrl}`);
  next();
};
