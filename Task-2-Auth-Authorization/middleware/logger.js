module.exports = (req, res, next) => {
  console.log(`[Task-2] ${req.method} ${req.originalUrl}`);
  next();
};
